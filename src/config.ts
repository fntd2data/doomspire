import { SiteConfig } from "./types";

export const GAME_CONFIG: SiteConfig = {
  password: "DOOMSPIRAL",
  info: {
    name: "Doomed to Spire",
    description: "remake of Doomspire Brickbattle!",
    version: "v1.0.0",
  },
  categories: [
    {
      id: "gameplay",
      title: "Gamemodes",
      version: "v1.0.0",
      order: 1,
      frames: [
        {
          id: "revamp",
          title: "Revamp Gamemode",
          version: "v1.0.0",
          content: [
            "the REVAMP gamemode is the base gamemode of the game, introducing all of the new mechanics to the game!",
            "- Enabled Armory (a way to change your weapons or change out armor)",
            "- 300 Tower Defense (every tower has 300 defense, get the defense to 0 to allow brick breaking for 9s)",
            "- 20% Tower Damage Reduction (towers take 20% less damage from any weapon)",
            "- 6S Respawn Time (players respawn every 6 seconds)",
            "Coins are also given based on the place of each team",
            "- 1ST Place: 600 Coins",
            "- 2ND Place: 450 Coins",
            "- 3RD Place: 300 Coins",
            "- 4TH Place: 150 Coins",
          ]
        },
        {
          id: "hardcore",
          title: "Hardcore Gamemode",
          version: "v1.0.0",
          content: [
            "the HARDCORE gamemode is the second gamemode of the game, basically used for tournaments or long time pvp",
            "this gamemode is supposed to make the game last longer, and make the game overall harder",
            "- Disabled Armory (all weapons will be put to default, armor wont add buffs to you anymore)",
            "- 600 Tower Defense (every tower has 300 defense, get the defense to 0 to allow brick breaking for 5s)",
            "- 40% Tower Damage Reduction (towers take 20% less damage from any weapon)",
            "- 9S Respawn Time (players respawn every 9 seconds)",
            "Coins are also given based on the place of each team",
            "- 1ST Place: 1500 Coins",
            "- 2ND Place: 1100 Coins",
            "- 3RD Place: 700 Coins",
            "- 4TH Place: 300 Coins",
          ]
        },
        {
          id: "Speedrun",
          title: "Speedrun Gamemode",
          version: "v1.0.0",
          content: [
            "the SPEEDRUN gamemode is the third gamemode of the game, basically used for short time pvp, or fast grinding",
            "this gamemode is supposed to make the game faster, and more classic doomspire sided",
            "- Disabled Armory (all weapons will be put to default, armor wont add buffs to you anymore)",
            "- 0 Tower Defense (you no longer have to deal damage to the tower to start destroying bricks)",
            "- 3S Respawn Time (players respawn every 3 seconds)",
            "Coins are also given based on the place of each team",
            "- 1ST Place: 300 Coins",
            "- 2ND Place: 250 Coins",
            "- 3RD Place: 200 Coins",
            "- 4TH Place: 150 Coins",
          ]
        }
      ]
    },
    {
      id: "playstyles",
      title: "Playstyles",
      version: "v1.0.0",
      order: 2,
      frames: [
        {
          id: "campaign",
          title: "Campaign",
          version: "v1.0.0",
          content: [
            "CAMPAIGN is a playstyle, aimed mainly towards solo playstyles, the whole game is just focused on PVB (players vs bots)",
            "the goal of this mode is to defend one tower from enemies!",
            "the enemies can shoot, explode or just target players to let other enemies in",
            "modes will be split into waves, if all players die on one wave, its game over!",
            "if a player dies on one wave, and other players carry to the next wave, all dead players get revived",
            "!WINNING THIS PLAYSTYLE WILL GRANT THE 2ND PLACE COIN REWARD!"
          ]
        },
        {
          id: "duels",
          title: "Duels",
          version: "v1.0.0",
          content: [
            "DUELS are a playstyle, aimed mainly towards player pvp",
            "players get split into 2 teams, Red and Blue!",
            "one player from each team, that has not been in a duel in the current round will be put in a duel",
            "the goal is for your teams player to win to gain a point!",
            "each duel game is split into 3 rounds",
            "the team with the highest amount of points at the end wins!",
            "!WINNING THIS PLAYSTYLE WILL GRANT THE 1ST PLACE COIN REWARD, LOSINGG THIS PLAYSTYLE WILL GRANT THE 4TH PLACE COIN REWARD!"
          ]
        },
        {
          id: "twovtwo",
          title: "2 V 2",
          version: "v1.0.0",
          content: [
            "2V2 is a playstyle, in which there are 2 teams",
            "both teams get 2 towers, and they spawn from them",
            "unlike Classic Playstyle, once a tower gets destroyed, the team doesnt get eliminated unless their second tower is destroyed",
            "last standing team wins",
            "!WINNING THIS PLAYSTYLE WILL GRANT THE 1ST PLACE COIN REWARD, LOSING THIS PLAYSTYLE WILL GRANT THE 3RD PLACE COIN REWARD!"
          ]
        },
        {
          id: "classic",
          title: "Classic",
          version: "v1.0.0",
          content: [
            "Classic is a playstyle, of how normally doomspire brickbattles goes",
            "this playstyle has 4 teams, each team has one tower",
            "when a tower falls, and no players in that team are alive, the whole team gets eliminated",
            "!WINNING THIS PLAYSTYLE GIVES REWARDS BASED ON THE PLACE!"
          ]
        }
      ]
    },
    {
      id: "weapons",
      title: "WEAPONS",
      version: "v1.0.0",
      order: 3,
      frames: [
        {
          id: "rocketlauncher",
          title: "Rocket Launcher",
          version: "v1.0.0",
          content: [
            "Rocket launcher is the first explosive weapon in the game",
            "- deals 100 damage on a 3stud radius",
            "- deals 55 damage on a 7stud radius",
            "- sends out 5 cubes, each one flying in different places and dealing 20 damage",
            "- explosions can launch players (usable for rocket jumps)",
            "Passives:",
            "- Dont Fall: player who shot gets knockbacked 2 studs",
            "- Gunboats: player who shot is immune to 30% of explosive damage",
          ]
        },
        {
          id: "bomb",
          title: "Bomb",
          version: "v1.0.0",
          content: [
            "the Bomb is the second explosive weapon in the game",
            "- hold LMB to charge your throw",
            "- release LMB to throw",
            "- the bomb starts when you start charging",
            "- if the bomb lands on someone, it deals 25 damage and knockbacks the player",
            "- explosion deals 100 damage on a 9 stud radius",
          ]
        },
        {
          id: "pbgun",
          title: "Paintball Gun",
          version: "v1.0.0",
          content: [
            "Paintball gun is the third explosive weapon in the game",
            "- deals 25 body shot damage",
            "- deals 45 headshot damage",
            "- paints the targets screen for 3s",
            "Passive:",
            "- Paint The Town Red: shooting at bricks will paint them in your color, any attack on that spot will deal 1.5x damage"
          ]
        },
        {
          id: "sword",
          title: "Sword",
          version: "v1.0.0",
          content: [
            "the Sword is the first melee weapon in the game",
            "- deals 25 damage per slash",
            "- deals 75 damage per lunge",
            "Passives:",
            "- Golden Knight: every 3rd attack lunges you 6 studs forward, and deals a lunge attack in your path",
            "- Didnt Bring Chainmail: every attack applies 5 damage over time for 2s"
          ]
        },
        {
          id: "trowel",
          title: "Trowel",
          version: "v1.0.0",
          content: [
            "the Trowel is the first builder weapon in the game",
            "- LMB to build 250 defense walls",
            "- hold RMB on a built wall to repair it for 25def every 3s",
            "Passives:",
            "- Bob: pressing LMB on a destroyed spot in your tower will repair it, connect the 2 missing sides and add +5 max defense (caps at 50), max defense will expire once all defense is destroyed"
          ]
        },
        {
          id: "slingshot",
          title: "Slingshot",
          version: "v1.0.0",
          content: [
            "the Slingshot is the first (and also fourth) ranged weapon in the game",
            "- hold LMB to charge your shot",
            "- release LMB to shoot",
            "- takes 5s to fully charge your shot",
            "- deals 7 damage on uncharged shot",
            "- deals 35 damage on charged shot, and knockbacks target by 1 studs",
          ]
        },
        {
          id: "superball",
          title: "Superball",
          version: "v1.0.0",
          content: [
            "the Superball is the second (and also fifth) ranged weapon in the game",
            "- press LMB to throw the super ball",
            "- deals 33 damage (+11 per target)",
            "Passives:",
            "- Wrecking Ball: if the SuperBall hits a target, it will ricochet to another player within 18 studs. max 3 ricochets",
          ]
        }
      ]
    }
  ]
};
