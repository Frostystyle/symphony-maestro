import { Client, Collection, Events, GatewayIntentBits, REST, RESTPostAPIApplicationCommandsJSONBody, Routes } from 'discord.js';
import { clientId, token } from './discord.config.json';
import { PingCommand } from 'commands/ping';
import { Command } from 'commands/command';
import { ListIPsCommand } from 'commands/listServerIps';

// Load commands
const commands: Collection<string, Command> = new Collection<string, Command>();
// This is where you register commands
commands.set(PingCommand.data.name, PingCommand);
commands.set(ListIPsCommand.data.name, ListIPsCommand);

const commandsJson: RESTPostAPIApplicationCommandsJSONBody[] = Array.from(commands.entries()).map(entry => entry[1].data.toJSON());

// Create the discord client
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// Create a rest client to register commands
const rest = new REST().setToken(token);

// Register commands
await (async () => {
    try {
        console.log(`Started refreshing ${commandsJson.length} application (/) commands.`);

        await rest.put(
            Routes.applicationCommands(clientId),
            { body: commandsJson }
        );
    } catch (error) {
        console.error(error);
    }
})();

// When client is ready...
client.once(Events.ClientReady, readyClient => {
    console.log(`Ready! Logged in as ${readyClient.user.tag}`);
    console.log("Server is listening");
});

// When the client is interacted with
client.on(Events.InteractionCreate, async interaction => {
    // And it's a chat input command
    if (!interaction.isChatInputCommand()) return;

    // Find the command in the registered commands
    const command = commands.get(interaction.commandName);

    // And it's a valid command
    if (!command) {
        console.error(`No command matching ${interaction.commandName} was found.`);
        return;
    }

    // Execute the command
    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(error);
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ content: "There was an error while executing this command!", ephemeral: true });
        } else {
            await interaction.reply({ content: "There was an error while executing this command!", ephemeral: true });
        }
    }
});

// Log the client in / start the bot
client.login(token);