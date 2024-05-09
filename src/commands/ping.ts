import { SlashCommandBuilder } from 'discord.js';
import { Command } from './command';

export default {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong!'),

    execute: async (interaction) => {
        await interaction.reply({
            content: "Pong!",
            ephemeral: true
        });
    }
} as Command;