import type { Article } from "./articles";

/**
 * Longer, checked versions of the most useful articles. Each entry replaces the short
 * version with the same slug. Plan names and sizes come from catalog.json; current
 * prices are deliberately left to the plan pages so these articles do not go stale.
 */
export const DEEP: Record<string, Partial<Article>> = {
  "setup-geysermc-java-bedrock-crossplay": {
    summary:
      "Let Bedrock players join your Java Paper or Purpur server with Geyser and Floodgate: the separate port, authentication and the \"Terracotta\" error.",
    readTime: "6 min read",
    sections: [
      {
        heading: "What Geyser and Floodgate do",
        body:
          "Geyser translates Bedrock Edition traffic into Java Edition traffic, so one Java server can host both kinds of players. Floodgate is its companion plugin: with it, Bedrock players join with their Microsoft/Xbox account and do not need a Java account. Both are plugins for Paper, Purpur or Spigot (or the matching mod for Fabric), so a Java server on one of our Minecraft plans can run them.",
      },
      {
        heading: "1. Install both plugins",
        body:
          "Put Geyser-Spigot.jar and floodgate-spigot.jar in the /plugins folder, either with SFTP, the file manager in the panel or the plugin installer, then restart the server once. Geyser and Floodgate create their folders and config files on the first start. Keep Geyser on its own current build: Bedrock updates often change the protocol, and an old Geyser jar is the most common reason a new Bedrock version cannot join.",
      },
      {
        heading: "2. Give Bedrock its own port",
        body:
          "Java uses the server's main port. Bedrock cannot share that port, so Geyser needs a second allocation. In the panel open Network and add an extra allocation if your plan includes one, or ask support to add one. Then open plugins/Geyser-Spigot/config.yml and set:\n\nbedrock:\n  address: 0.0.0.0\n  port: <your extra port>\n\nKeep address as 0.0.0.0. Writing your hostname or IP address there stops Geyser from binding inside the container. Current Bedrock versions connect over NetherNet, which needs this port open for TCP (the connection handshake) and UDP (the game traffic); our allocations open both.",
      },
      {
        heading: "3. Set authentication",
        body:
          "In config.yml under java, keep auth-type: floodgate so Bedrock players do not need a Java account. If your server runs online-mode=false behind a login plugin, check that the plugin supports Floodgate players, otherwise Bedrock players get stuck at the login prompt. Bedrock names get a prefix (a dot by default) so they cannot clash with Java names.",
      },
      {
        heading: "4. Join from Bedrock",
        body:
          "In Minecraft Bedrock choose Play, Servers, Add Server. Enter your server address and the Bedrock port you chose in step 2 (not the Java port). Java players keep using the main port as before. Open /geyser version in the console to confirm Geyser is loaded.",
      },
      {
        heading: "The \"Terracotta\" error on Bedrock",
        body:
          "Recent Bedrock versions show an error called Terracotta (error code InitialConnection-149) when the client cannot reach the server's NetherNet signaling or uses an unsupported transport. The usual causes are: Geyser sharing the Java port, the Bedrock port open for UDP only, an old Geyser build, or the port in the config not matching your allocation. Check those four things, restart, and test again. If it still fails, send support the Geyser startup lines from the console.",
      },
      {
        heading: "Common problems",
        body:
          "- Geyser starts but nobody can join: the Bedrock port is the Java port, or it is not one of your allocations.\n- Bedrock players join but cannot move or are kicked: a plugin or anti-cheat is blocking them; allow Floodgate players.\n- Items or blocks look wrong: Geyser needs the matching resource packs and a recent build; update Geyser before anything else.\n- Skins do not load: the skin service may be unreachable for a moment; it retries automatically.",
      },
    ],
  },

  "bedrock-dedicated-server": {
    summary:
      "Run a native Bedrock Dedicated Server on TreeMC: NetherNet ports, the settings the panel controls and how players join.",
    readTime: "5 min read",
    sections: [
      {
        heading: "Java with Geyser or a native Bedrock server?",
        body:
          "A Bedrock Dedicated Server is Mojang's own server software for Bedrock Edition. Only Bedrock players can join it, and it does not support Java plugins. If you want Java and Bedrock players on one world, use a Java server with Geyser instead (see the crossplay guide). Choose the dedicated server when your players are all on Bedrock and you want vanilla behaviour, behavior packs or add-ons.",
      },
      {
        heading: "Order and first start",
        body:
          "Choose Bedrock Dedicated as the software when you order a Minecraft plan, or switch the egg in the panel. On the first start the panel downloads the current server files and creates the world, which takes a minute. The console prints Server started when it is ready.",
      },
      {
        heading: "Which settings the panel controls",
        body:
          "The Startup tab has the server name, game mode, difficulty and cheats. The panel writes these into server.properties every time the server starts, so change them in the Startup tab, not by editing the file, or your edits are overwritten. Everything else is in server.properties: max-players, view-distance, tick-distance, level-name, online-mode and allow-list. Operators and player permissions are in permissions.json, and the allow list is in allowlist.json.",
      },
      {
        heading: "Ports and the NetherNet transport",
        body:
          "Current Bedrock servers default to transport=nethernet. In this mode the server listens on one TCP port for the connection handshake and uses UDP for the game traffic. Set server-port to the allocation shown in the Network tab. If you set server-udp-ports, use the same port and, when the server sits behind NAT, write it as public-ip:port:port so clients receive the real address. The server-portv6 setting is ignored in NetherNet mode.",
      },
      {
        heading: "Performance settings for small plans",
        body:
          "A lower view-distance helps more than anything else. On plans with one CPU core, a view-distance of 10 to 12 and a max-threads value of 1 or 2 are reasonable starting points; raising them does not help if the plan has no spare CPU. Keep tick-distance at 4 unless you have a reason to change it.",
      },
      {
        heading: "Join and troubleshoot",
        body:
          "In Minecraft choose Servers, Add Server and enter the address and port from the Network tab. If you see Terracotta, a connection error, or the server appears offline, remember that server list websites that use the older RakNet ping can show a NetherNet server as offline even when it works. Test from the game itself. If that fails, check that the port in server.properties matches your allocation and read the end of the console for errors.",
      },
    ],
  },

  "optimize-papermc-tps": {
    summary:
      "Fix lag on Paper and Purpur in order: measure with /tps and spark, then tune view distance, entities, chunk loading and startup flags.",
    readTime: "7 min read",
    sections: [
      {
        heading: "Measure before you change anything",
        body:
          "Run /tps in the console or in game: 20.0 is perfect. Run /mspt (Paper) to see milliseconds per tick; the server stays at 20 TPS while MSPT is under 50. To find the cause, install the spark plugin and run /spark profiler start, play for a few minutes, then /spark profiler stop and open the link. The profile shows exactly which plugin, entity type or world task takes the time, so you fix one real problem instead of guessing.",
      },
      {
        heading: "Lower view distance and simulation distance",
        body:
          "In server.properties, view-distance controls how far players see and simulation-distance controls how far things are ticked (mobs, crops, redstone). Many servers run well with view-distance=8 and simulation-distance=5 or 6. Lowering simulation-distance reduces ticking work the most and players barely notice it. Change one value, restart, and compare MSPT.",
      },
      {
        heading: "Pre-generate the world",
        body:
          "Generating new chunks is one of the heaviest tasks a server does. Install Chunky and run /chunky radius 3000 then /chunky start before opening the server, so exploring players load existing chunks. Do this at a quiet time and let it finish. Set a world border that matches what you generated.",
      },
      {
        heading: "Control entities",
        body:
          "Large mob farms and item piles cost more than almost anything else. In bukkit.yml lower the spawn-limits for monsters and animals, and in spigot.yml reduce entity-activation-range so far-away mobs tick less. Paper has more settings in config/paper-world-defaults.yml, for example per-player-mob-spawns (keeps one player from using the whole mob cap). Change a few values at a time and check the spark profile again.",
      },
      {
        heading: "Use sensible startup flags",
        body:
          "Wrong memory flags cause long pauses. The Startup tab on our panel has presets for the Java flags: the Hosting Balanced preset is a safe default, the Aikar's Flags presets suit Paper, Purpur and Spigot servers, and Generational ZGC is for Java 21 and newer. Do not give Java all of the plan's memory: the server needs some memory outside the Java heap too. Our presets use a percentage of the container memory for this reason.",
      },
      {
        heading: "Watch the CPU limit",
        body:
          "Plans list CPU as a percentage where 100% is one core. A Minecraft server's main game loop runs on one thread, so a slow main thread is limited by single-core speed, not by the total. If the panel shows the CPU graph pinned at the plan limit while MSPT is high, you have used what the plan gives; reduce load or move to a larger plan.",
      },
      {
        heading: "Plugins and the usual suspects",
        body:
          "Remove plugins you do not need. Be careful with anti-cheat, world-protection and economy plugins on busy servers, and check the spark profile for them. Keep Paper updated: performance fixes arrive in new builds. Take a backup before any large change so you can go back.",
      },
    ],
  },

  "host-discord-bot-24-7": {
    summary:
      "Deploy a Node.js or Python Discord bot on TreeMC Bot Hosting: upload code, set the token safely, choose a plan and keep it running.",
    readTime: "6 min read",
    sections: [
      {
        heading: "What you need",
        body:
          "A bot project (Node.js with discord.js, or Python with discord.py or a similar library), the bot token from the Discord Developer Portal, and a Bot Hosting plan. Our BOT 1, BOT 2 and BOT 3 plans give 1 GB, 2 GB and 4 GB of RAM with 50%, 100% and 200% of a vCPU. A small bot that answers commands fits in BOT 1; bots that cache many members, play music or run databases need more memory.",
      },
      {
        heading: "1. Upload your files",
        body:
          "Open the panel and use the file manager, or connect with SFTP. Upload your project without the node_modules folder or Python virtual environment. For Node.js include package.json; for Python include requirements.txt. Do not upload a file that contains your token.",
      },
      {
        heading: "2. Set the startup command and install dependencies",
        body:
          "In the Startup tab set the main file (for example index.js or main.py). The egg installs packages from package.json or requirements.txt when the server starts. Check the console on the first start: if a package fails to install, the error is printed there, usually a typo in the package name or a missing system library.",
      },
      {
        heading: "3. Keep the token out of your code",
        body:
          "Store the token in an environment variable or a .env file that is not shared, and read it in code (process.env.BOT_TOKEN in Node.js, os.environ[\"BOT_TOKEN\"] in Python). If a token ever appears in a public repository or screenshot, reset it in the Developer Portal immediately: anyone who has it controls your bot.",
      },
      {
        heading: "4. Intents and permissions",
        body:
          "If the bot starts but does not see messages or members, enable the matching Privileged Gateway Intents (Message Content, Server Members, Presence) in the Developer Portal and request them in your code. A bot that logs in but stays silent is almost always missing an intent or a channel permission, not a hosting problem.",
      },
      {
        heading: "5. Stay online",
        body:
          "Press Start. Pterodactyl restarts a server that crashes, within limits to avoid a crash loop, but it cannot fix a bug: handle errors in your code (catch rejected promises and exceptions) so one bad command does not stop the process. Use the console to read errors, and use schedules in the panel for a daily restart if your bot leaks memory.",
      },
      {
        heading: "Troubleshooting",
        body:
          "- Invalid token: the token has a space or was reset; paste it again.\n- Out of memory: the process was killed; reduce caching or move to the next plan.\n- Cannot find module: a dependency is missing from package.json; add it and restart.\n- Disallowed intents: enable the intent in the Developer Portal.",
      },
    ],
  },

  "velocity-proxy-network": {
    summary:
      "Connect a lobby and game servers behind one address with Velocity: ports, modern forwarding, the shared secret and the Java version.",
    readTime: "6 min read",
    sections: [
      {
        heading: "How a proxy network works",
        body:
          "Players connect to the Velocity proxy, and the proxy sends them to a backend server (a lobby, survival, minigames). Velocity is a Java proxy built for this and is the current choice for new networks. Each backend is a normal Paper or Purpur server with its own port, and only the proxy's address is shared with players.",
      },
      {
        heading: "1. Create the servers",
        body:
          "Create one server with Velocity as the software and one Java server for each backend, for example lobby and survival. Note each server's address and port from the Network tab. Current Velocity builds need a recent Java version; if the proxy does not start with a Java version error, pick a newer Java image in the Startup tab.",
      },
      {
        heading: "2. Configure velocity.toml",
        body:
          "In velocity.toml set bind to the proxy's own port, list each backend under [servers] with its address and port, and set try to the lobby so new players land there. Set player-info-forwarding-mode = \"modern\". Velocity creates a forwarding.secret file; the same secret must be on every backend.",
      },
      {
        heading: "3. Configure every backend",
        body:
          "On each Paper server open config/paper-global.yml and under proxies > velocity set enabled: true, online-mode: true and secret to the content of forwarding.secret. In server.properties set online-mode=false because the proxy authenticates players. This part is important: with online-mode off and no secret, anyone who knows a backend's address could join as any player. Always set the secret and keep it private.",
      },
      {
        heading: "4. Restart and test",
        body:
          "Start the backends first, then the proxy. Join through the proxy address. In the proxy console, /server shows the available servers and lets staff move between them. If a player is kicked with a forwarding error, the secret on that backend does not match.",
      },
      {
        heading: "Bedrock players",
        body:
          "To let Bedrock players join the network, run Geyser on the proxy (the Velocity version of Geyser) and give it its own port; see the crossplay guide. Floodgate must be on the proxy and on the backends that need to recognise Bedrock players.",
      },
    ],
  },

  "rust-server-setup": {
    summary:
      "Get a Rust server ready on TreeMC: what the Starter and Pro plans include, first start, server settings, plugins with Oxide/uMod, and how to plan wipes.",
    readTime: "6 min read",
    sections: [
      {
        heading: "Plans and expectations",
        body:
          "Rust Starter has 8 GB of RAM, 200% CPU and 40 GB of NVMe storage; Rust Pro has 16 GB of RAM, 400% CPU and 80 GB of NVMe. Rust is a demanding game: memory use grows with the map size, the number of players and the number of plugins, and the map must be regenerated on every wipe. Start from the Starter plan for a small community and move to Pro when memory or CPU is constantly high.",
      },
      {
        heading: "First start",
        body:
          "The first start downloads the game server files and generates the map, which takes a while. Watch the console until it reports the server is ready. Do not restart the server while it is downloading or generating.",
      },
      {
        heading: "Main settings",
        body:
          "Set the server name, description, maximum players, map size and seed in the Startup tab. Smaller maps use less memory and make players meet sooner; larger maps need more RAM and a longer first start. Changing the seed or the map size creates a new map, so decide before players arrive.",
      },
      {
        heading: "Plugins with Oxide / uMod",
        body:
          "Rust plugins use the uMod (Oxide) framework. Install the framework on the server first, then put plugin files in the oxide/plugins folder; the server loads them without a restart. Read each plugin's page for its permissions and config. Download plugins only from sources you trust, and remove any plugin you do not need because each one adds server load.",
      },
      {
        heading: "Wipes",
        body:
          "Rust servers wipe the map regularly, and Facepunch's monthly forced wipe also requires servers to update on the first Thursday of the month. Plan your wipes, take a backup before wiping, and tell players the schedule in the server description and on Discord. A map wipe removes the map and buildings; a blueprint wipe also removes learned blueprints. The panel's backup and schedule features help here.",
      },
      {
        heading: "Protection",
        body:
          "Our Rust plans include DDoS protection. You are still responsible for admin access: keep the RCON password private and give admin rights only to people you trust.",
      },
    ],
  },

  "minecraft-ram-and-cpu-guide": {
    summary:
      "How much RAM and CPU does a Minecraft server need? A practical guide to choosing between our 2 GB and 32 GB plans for survival, plugin and modded servers.",
    readTime: "6 min read",
    sections: [
      {
        heading: "Our plan sizes",
        body:
          "Memory differs by region. India, Intel Xeon: Sprout 2 GB, Acorn 4 GB, Sapling 6 GB, Shrub 8 GB, Birch 10 GB, Grove 12 GB, Forest 16 GB, Canopy 20 GB, Redwood 24 GB, Titan Oak 32 GB. India, AMD EPYC: Ember 2 GB, Flare 4 GB, Spark 6 GB, Pulse 8 GB, Surge 12 GB, Storm 16 GB, Blaze 24 GB, Supernova 32 GB, Titan 48 GB. Dubai, Intel Xeon: Sprout 2 GB, Acorn 3 GB, Sapling 4 GB, Shrub 5 GB, Birch 6 GB, Grove 8 GB, Forest 12 GB, Canopy 16 GB, Redwood 24 GB, Titan Oak 32 GB. Dubai, AMD EPYC: Ember 2 GB, Flare 3 GB, Spark 4 GB, Pulse 6 GB, Surge 8 GB, Storm 12 GB, Blaze 16 GB, Supernova 24 GB, Titan 32 GB. The plan pages show the current CPU share, storage and price for each.",
      },
      {
        heading: "RAM is for the world, CPU is for the tick",
        body:
          "Memory holds loaded chunks, plugins and mods. CPU decides how fast each game tick finishes. Minecraft's main loop runs on one thread, so the speed of one core matters more than a large number of cores. When a server lags with plenty of free memory, the problem is usually CPU or a plugin, not RAM.",
      },
      {
        heading: "Rough starting points",
        body:
          "These are starting points, not guarantees, because plugins, world size and player behaviour change the result:\n- 2 to 4 GB: a small friends server on Paper or Purpur with few plugins.\n- 6 to 8 GB: a growing survival server, or a light modpack for a few players.\n- 12 to 16 GB: a busy plugin server, or a large modpack.\n- 24 to 32 GB: big networks, heavy modpacks and many concurrent players.\nStart smaller than you think and upgrade when the panel shows memory or CPU running at the limit.",
      },
      {
        heading: "Modpacks need more than vanilla",
        body:
          "Modded servers (Forge, NeoForge, Fabric) use much more memory than plugin servers, and the modpack's own page usually states a minimum. Follow it, then add headroom for players and the world.",
      },
      {
        heading: "Do not give Java every megabyte",
        body:
          "Java needs memory outside the heap for itself and for native work. The startup presets in our panel use a percentage of the plan's memory for the heap, so the server does not exceed the plan limit and get killed. Avoid copying large -Xmx values from guides written for dedicated machines.",
      },
      {
        heading: "Choosing between the two ranges",
        body:
          "Pick the range with the plan finder on the Minecraft hosting page, and read the Intel vs AMD article for the difference. If you are unsure, start with the smaller plan; you can upgrade without rebuilding the server.",
      },
    ],
  },

  "intel-vs-amd-for-minecraft": {
    summary:
      "Intel Xeon or AMD EPYC for your Minecraft server? How the single-thread speed of the main game loop affects the choice and how to test a plan before you commit.",
    readTime: "5 min read",
    sections: [
      {
        heading: "Why the CPU matters",
        body:
          "A Minecraft server does most of its work on one main thread: ticking entities, redstone and chunk updates. A faster core finishes each tick sooner and keeps TPS at 20 during busy moments. Extra cores help with background work such as chunk loading, networking and the garbage collector, but they do not speed up the main thread.",
      },
      {
        heading: "Our two ranges",
        body:
          "The Intel Xeon range (Sprout to Titan Oak) is the budget choice and suits small and medium survival servers. The AMD EPYC range (Ember to Titan) is the performance choice and is aimed at heavier plugin sets and modpacks. Each range has plans from 2 GB up to 32 GB, and plan pages list the CPU share and the location.",
      },
      {
        heading: "How to compare honestly",
        body:
          "Do not choose on the processor name alone. Install spark, run /spark profiler for a few minutes while a normal number of players is online, and read the MSPT numbers. If MSPT stays well under 50 on a plan, a faster CPU will not help; if it sits near or over 50, check for a plugin or entity problem first, then consider the performance range.",
      },
      {
        heading: "Location also matters",
        body:
          "Choose the location closest to most of your players. Network delay is added to every action, and a nearby server on a slower CPU often feels better than a faraway one. Minecraft hosting is available in India (Noida / Delhi) and Dubai; plan availability can change, so check the plan page.",
      },
      {
        heading: "Still unsure?",
        body:
          "Start with the smaller Intel plan for a new community and upgrade when profiling shows a limit. Ask the team on Discord if you are moving a large server and want a recommendation.",
      },
    ],
  },

  "how-to-choose-vps-location-and-cpu": {
    summary:
      "Choose a VPS location and CPU: Intel Xeon in India and Germany, AMD EPYC in India, Germany, Singapore, USA and Canada, and Ryzen 9 for high single-thread speed.",
    readTime: "6 min read",
    sections: [
      {
        heading: "Start with where your users are",
        body:
          "Network distance adds delay to every request, so choose the region closest to most of your users: India (Noida / Delhi) for Indian and South Asian traffic, Germany for Europe, Singapore for Southeast Asia, and the USA or Canada for North America. Test with ping or traceroute from a place like your users', not only from your own connection.",
      },
      {
        heading: "The CPU families we offer",
        body:
          "- Intel Xeon Standard (India, Noida): E5-2673 v4, E5-2682 v4, E5-2696 v4, Gold 6154, Platinum 8168 and Platinum 8269CY processors, a steady choice for web backends and small multi-service setups.\n- Intel Xeon Gold (Germany): Xeon Gold 6150.\n- AMD EPYC Premium (India and Canada): in India the EPYC 7F72 (3.20 GHz, Delhi) and EPYC 7K62 (2.60 GHz, Mumbai / Noida), good for Docker, databases and parallel work.\n- AMD EPYC Milan (Germany, Singapore and USA).\n- AMD Ryzen 9 5900X and 9950X: high single-thread speed, useful for game servers and tasks that depend on one fast core.",
      },
      {
        heading: "Match the CPU to the workload",
        body:
          "Many small requests and many processes (web servers, containers, databases) benefit from more cores. One heavy thread (some game servers, single-threaded scripts) benefits from a faster core. If you are not sure, start with the plan that fits your memory and storage and watch CPU use for a week before upgrading.",
      },
      {
        heading: "What else to check",
        body:
          "Compare RAM, NVMe storage, bandwidth and the price per month on the plan page. Every plan page shows the exact specs and the location. For a Windows desktop, choose a Windows RDP plan instead of a Linux VPS.",
      },
      {
        heading: "Changing later",
        body:
          "You can order a new VPS in another region and move your data with rsync or a backup restore. Keep backups before any move.",
      },
    ],
  },

  "why-your-server-lags": {
    summary:
      "Find out why a Minecraft server lags: tell server lag from player lag, read TPS and MSPT, and fix the most common causes in a sensible order.",
    readTime: "6 min read",
    sections: [
      {
        heading: "Server lag or connection lag?",
        body:
          "Server lag means the server cannot finish its ticks in time: blocks reappear, mobs freeze and everyone is affected. Connection lag affects one player: high ping, but the server is fine. Run /tps: if it is 20.0 and a player still lags, look at their connection or route; if TPS is below 20 for everyone, the server is overloaded.",
      },
      {
        heading: "Measure with TPS, MSPT and spark",
        body:
          "On Paper and Purpur use /tps and /mspt. A tick has 50 milliseconds, so MSPT under 50 is healthy. To find the cause use spark: /spark profiler start, wait a few minutes in normal play, then /spark profiler stop and read the report. It points at the plugin, mob type or world task using the time.",
      },
      {
        heading: "The usual causes, in order",
        body:
          "1. Too many entities: large farms, item piles, villager halls.\n2. World generation: players exploring new chunks, fixed by pre-generating with Chunky.\n3. Heavy plugins: check their spark entries first.\n4. High view-distance or simulation-distance for the plan size.\n5. Not enough memory, shown by long pauses and a full heap.\n6. Slow disk work: huge backups or world saves during busy hours.",
      },
      {
        heading: "Quick fixes",
        body:
          "Lower simulation-distance to 5 or 6 and view-distance to 8, limit mobs per chunk, remove idle plugins, run Chunky, and schedule backups for quiet hours. Restart and compare MSPT after each change so you know what helped.",
      },
      {
        heading: "Check the plan limits",
        body:
          "The panel graphs show CPU and memory. CPU pinned at the plan's limit while MSPT is high means the server has used what the plan gives; either reduce load or upgrade. Memory near the limit with long pauses means more memory or lower memory use is needed.",
      },
      {
        heading: "When it is not the server",
        body:
          "If TPS is steady at 20 but a player has high ping, ask them to test another network and check for background downloads. Location also matters: choose the server location closest to most of your players.",
      },
    ],
  },

  "paper-vs-purpur-vs-fabric-vs-forge": {
    summary:
      "Paper, Purpur, Fabric or Forge: what each server software is for, which plugins and mods it supports, and how to choose for a survival, minigame or modded server.",
    readTime: "5 min read",
    sections: [
      {
        heading: "Plugins or mods?",
        body:
          "Plugins change how a server behaves while players use the normal game; Bukkit-style plugins run on Paper, Purpur and Spigot. Mods add new content and need the same mods on the player's side in most cases; they run on Fabric, Forge or NeoForge. This choice decides everything else, so start from the plugin or mod you actually want.",
      },
      {
        heading: "Paper",
        body:
          "Paper is a high-performance fork of Spigot with many fixes and options. It is the default for survival, SMP and minigame servers because it runs almost every Bukkit plugin and is well maintained. Start here if you are unsure.",
      },
      {
        heading: "Purpur",
        body:
          "Purpur is built on Paper and adds many gameplay options in its configuration. Choose it when you want those extra options and still need Paper's plugin support and performance.",
      },
      {
        heading: "Fabric",
        body:
          "Fabric is a light mod loader that updates quickly for new Minecraft versions. It suits performance mods and modern mod collections. Check that every mod you want has a Fabric version.",
      },
      {
        heading: "Forge and NeoForge",
        body:
          "Forge and NeoForge host the larger content mods and many established modpacks. Use the version the modpack states, and give modded servers more memory than plugin servers.",
      },
      {
        heading: "Switching and versions",
        body:
          "You can change server software and version from the panel, but take a backup first: worlds from newer versions cannot always be opened by older ones, and plugin and mod files must match the new software.",
      },
    ],
  },
};
