
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs')
module.exports = {
	data: new SlashCommandBuilder()
		.setName('tax')
		.setDescription('tax')
        .addNumberOption(option =>
            option.setName('robux')
                .setDescription('without tax')
                .setRequired(true)),
	async execute(interaction) {
        const target = interaction.options.getNumber('robux')
        const answer = Math.ceil(target / 0.7)
        const exampleEmbed = new EmbedBuilder()
        .setColor(0x0099FF)
        .setTitle('Tax Calculation')
        .setDescription('With tax the amount would be '+answer+' robux.');
    const banned = new EmbedBuilder()
	.setColor("Red")
	.setTitle('Banned')
	.setDescription('You have been banned from using roblox tax calculator. Please email support@noahspringob.xyz for more information and to appeal.');
	fs.readFile("/home/container/commands/tax/banland.txt", function (err, data) {
  if (err) throw err;
  if(data.includes(interaction.user.id)){
    interaction.reply({embeds: [banned]})
    fetch("PUTWEBHOOKHEREORDONT", {
      method: "POST",
      body: JSON.stringify({
          content: null,
          embeds: [
            {
              title: "Banned use",
              description: 'The user: ' + interaction.user.username,
              color: null
            }
          ],
          attachments: []
        }),
      headers: {
        "Content-type": "application/json; charset=UTF-8"
      }
      })
     .then((response) => response.json())
  .then((json) => console.log(json)); 
   }
   else {
      interaction.reply({ embeds: [exampleEmbed] });
 
   }
 });
 
   },
 };
 