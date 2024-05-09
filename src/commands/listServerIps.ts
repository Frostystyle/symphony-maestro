import { SlashCommandBuilder, EmbedBuilder } from "discord.js";
import { Command } from "./command";
import * as ips from "../ips.config.json";

export const ListIPsCommand: Command = {
    data: new SlashCommandBuilder()
        .setName('ips')
        .setDescription('List of minecraft server ips'),
    async execute(interaction) {
        const description: string[] = [];

        Object.keys(ips).forEach((k) => {
            if (k !== "default") {
                description.push(`### ${k} - ${ips[k].version}`);
                description.push(`\`\`\`${ips[k].domain}\`\`\``);
            }
        });

        const embed = new EmbedBuilder()
            .setColor(0xF87510)
            .setDescription(description.join("\n"))
            .setFooter({ text: "Made with ❤️ by Lemons" });

        interaction.reply({
            embeds: [embed],
            ephemeral: true
        });
    }
};