import 'dotenv/config';
import { Client, GatewayIntentBits, Partials, ActivityType, REST, Routes, SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } from 'discord.js';

const token = process.env.DISCORD_TOKEN;
if (!token) {
	console.error('Missing DISCORD_TOKEN in environment');
	process.exit(1);
}

const client = new Client({
	intents: [
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent
	],
	partials: [Partials.Channel]
});

// Visual Fisher–style presence
client.once('ready', () => {
	client.user.setActivity({
		name: 'Fishing the high seas',
		type: ActivityType.Playing
	});
	console.log(`Logged in as ${client.user.tag}`);
});

// Register a demo slash command: /fish
const commands = [
	new SlashCommandBuilder()
		.setName('fish')
		.setDescription('Cast your line and see what you catch!')
].map(c => c.toJSON());

async function registerCommands() {
	const rest = new REST({ version: '10' }).setToken(token);
	try {
		const appId = (await rest.get(Routes.oauth2CurrentApplication())).id;
		await rest.put(Routes.applicationCommands(appId), { body: commands });
		console.log('Slash commands registered globally.');
	} catch (err) {
		console.error('Failed to register slash commands:', err);
	}
}

client.on('interactionCreate', async interaction => {
	if (!interaction.isChatInputCommand()) return;
	if (interaction.commandName !== 'fish') return;

	// Visual Fisher–style embed
	const embed = new EmbedBuilder()
		.setColor(0x2b2d31)
		.setTitle('You cast your line...')
		.setDescription('A shadow darts beneath the surface. What will it be?')
		.setThumbnail('https://raw.githubusercontent.com/enchanted-brain/assets/main/fish-icon.png')
		.addFields(
			{ name: 'Bait', value: 'Worms', inline: true },
			{ name: 'Location', value: 'Open Sea', inline: true },
			{ name: 'Streak', value: 'x3', inline: true }
		)
		.setFooter({ text: 'Visual style demo — not affiliated with Virtual Fisher' })
		.setTimestamp();

	// Action buttons resembling Virtual Fisher layout
	const row = new ActionRowBuilder().addComponents(
		new ButtonBuilder().setCustomId('fish_again').setStyle(ButtonStyle.Primary).setLabel('Fish Again'),
		new ButtonBuilder().setCustomId('sell').setStyle(ButtonStyle.Secondary).setLabel('Sell'),
		new ButtonBuilder().setCustomId('inventory').setStyle(ButtonStyle.Secondary).setLabel('Inventory')
	);

	await interaction.reply({ embeds: [embed], components: [row], ephemeral: false });
});

client.on('interactionCreate', async interaction => {
	if (!interaction.isButton()) return;
	if (interaction.customId === 'fish_again') {
		await interaction.update({ content: 'Casting again...', components: [], embeds: [] });
		await interaction.followUp({ content: '/fish', ephemeral: false });
	} else if (interaction.customId === 'sell') {
		await interaction.reply({ content: 'Sold your catch!', ephemeral: true });
	} else if (interaction.customId === 'inventory') {
		await interaction.reply({ content: 'Inventory: Worms x10, Rod x1', ephemeral: true });
	}
});

registerCommands().then(() => client.login(token));