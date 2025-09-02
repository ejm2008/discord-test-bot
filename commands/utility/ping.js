const { SlashCommandBuilder, MessageFlags } = require('discord.js');
// const wait = require('node:timers/promises').setTimeout;

module.exports = {
	cooldown: 5,
	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('Replies with Pong!')
		.addStringOption(option =>
			option.setName('input')
			.setAutocomplete(true)
			.setDescription('The input to echo back')),
	async execute(interaction) {
		await interaction.reply('Pong!');
		await interaction.followUp('Pong new!');
	},
};