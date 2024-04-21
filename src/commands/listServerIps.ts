import { SlashCommandBuilder } from "discord.js";
import { Command } from "./command";

export const ListIPsCommand: Command = {
    data: new SlashCommandBuilder()
        .setName('ips')
        .setDescription('List of minecraft server ips'),
    async execute(interaction) {
        interaction.reply("blah blah blah")
    }
};