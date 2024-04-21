import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";

export type Command = {
    data: SlashCommandBuilder,
    execute: CommandExecuteFunction
}

interface CommandExecuteFunction {
    (interaction: ChatInputCommandInteraction)
}