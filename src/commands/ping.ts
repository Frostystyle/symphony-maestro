import { SlashCommandBuilder } from 'discord.js';
import { Command } from './command';

export const PingCommand: Command = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong!'),
    async execute(interaction) {
        await interaction.reply({
            content: "Pong!",
            ephemeral: true
        });
    }
};