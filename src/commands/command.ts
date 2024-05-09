import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";

export interface Command {
    data: SlashCommandBuilder,
    execute: CommandExecuteFunction
}

interface CommandExecuteFunction {
    (interaction: ChatInputCommandInteraction)
}