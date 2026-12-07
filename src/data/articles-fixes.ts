import type { Article } from "./articles";

/** Long-form troubleshooting and optimisation guides, based on problems we have diagnosed on real servers. */
export const FIX_ARTICLES: Article[] = [
  {
    slug: "fix-minecraft-bedrock-terracotta-error",
    kind: "guide",
    category: "Minecraft Guide",
    title: "Fix the Bedrock \"Terracotta\" Error on Geyser and Bedrock Servers",
    summary: "Why Bedrock players get a Terracotta join error, how NetherNet and RakNet differ, which ports to open and how to test the fix.",
    readTime: "8 min read",
    sections: [
      {
        heading: "What the error means",
        body: "Minecraft Bedrock gives some connection errors block or colour style code names. \"Terracotta\" has been reported with the code InitialConnection-149. In practice you will see it when the game cannot set up a connection to the server using the transport it expects.\n\nIt is not a problem with the player's world or skin, and reinstalling the game rarely helps. The cause is almost always on the server side: the wrong port, a transport the client no longer uses, or an out-of-date Geyser build.",
      },
      {
        heading: "RakNet and NetherNet: two different transports",
        body: "Bedrock servers used RakNet for years. It is a UDP protocol: the client sends packets straight to one address and port.\n\nCurrent Bedrock releases (26.60 and later) join third-party servers over NetherNet, which is based on WebRTC. It works in two steps:\n- Signaling: the client contacts the server on a TCP port to agree how to connect.\n- Game traffic: the actual play then runs over UDP.\n\nThis has two consequences that catch people out. A server needs TCP as well as UDP, and a status website that only sends the old RakNet ping can show a NetherNet server as \"offline\" while players can still join it.",
      },
      {
        heading: "Cause 1: Geyser shares the Java port",
        body: "This is the most common cause on a Java server with crossplay. Java already listens on the main port over TCP. If Geyser is set to the same port number, it cannot open its TCP signaling listener there. The console shows a warning similar to:\n\n\"Built-in signaling cannot use port 25565 because the Java server already uses it.\"\n\nThe fix is to give Bedrock a different port. Add a second port (allocation) in the panel under Network, or ask support to add one.",
      },
      {
        heading: "Fix it in the Geyser config",
        body: "Stop the server, then open plugins/Geyser-Spigot/config.yml and look at the bedrock section. Setting names can change between Geyser builds, so follow the comments in your own file.\n\n- port: your extra port, not the Java port.\n- transport: nethernet for current clients only, or both to also accept older RakNet clients.\n- webrtc-port: a further port for the game connection, if your host only allows specific ports. Assign it in the panel too.\n- signaling mode: builtin serves direct joins by address. hybrid also registers with Geyser's external signaling service and prints a web join link.\n\nSave, start the server and read the console. Players on Bedrock then add the server with your address and the Bedrock port. Java players keep the old port.",
      },
      {
        heading: "Cause 2: Geyser or the client is out of date",
        body: "Bedrock updates reach phones and consoles automatically, often before server owners update Geyser. If joining stopped working the day of a game update, download the newest Geyser build and Floodgate, replace the jar files and restart.\n\nReplace only the jar. Keep the plugins/Geyser-Spigot folder. If that folder is deleted, Geyser writes a fresh config with default ports and your fix is lost, which is an easy way for the error to come back.",
      },
      {
        heading: "Native Bedrock Dedicated Server",
        body: "Mojang's own server does not use Geyser. Check server.properties:\n\n- server-port must match the port assigned in your panel.\n- transport should be nethernet for current clients.\n- If the server runs inside a container or behind NAT, server-udp-ports tells clients the public address and port to use, in the form public-ip:public-port:local-port.\n\nRestart after any change. The console should show that the server signed in to Mojang's signaling service.",
      },
      {
        heading: "Test in this order",
        body: "1. Read the console from startup for Geyser or signaling warnings.\n2. Confirm every port you used is assigned to the server.\n3. Join from a real Bedrock client with the Bedrock port. This is the test that matters.\n4. If it fails, try the web join link from the console, if you enabled hybrid mode. If the link works but the address does not, the problem is the direct port or signaling setup.\n5. If you use a login plugin with online-mode=false, make sure it lets Floodgate players through.\n6. Still stuck: open a ticket with the exact error code, the Bedrock version, and the console lines from startup.",
      },
    ],
  },
  {
    slug: "fix-server-install-failed-and-missing-jar",
    kind: "guide",
    category: "Minecraft Guide",
    title: "Server Install Failed or \"Unable to Access Jarfile\": How to Fix It",
    summary: "Work out why a game server will not install or start: missing server jar, invalid jarfile, wrong version setting or failed download.",
    readTime: "7 min read",
    sections: [
      {
        heading: "How a panel install works",
        body: "When you create or reinstall a server, the panel runs an install script for the software you picked. The script downloads the server files, then your server starts with a startup command such as java -jar server.jar.\n\nTwo things can go wrong: the script fails (the panel may show an install failed state), or the script finishes but the file is missing or broken. In the second case the panel looks fine and the problem only appears when you press Start.",
      },
      {
        heading: "\"Error: Unable to access jarfile server.jar\"",
        body: "Java could not find the file named in the startup command. Check:\n\n- Open the file manager. Is there a .jar file in the main folder at all?\n- If there is one with a different name, set the Server Jar File value on the Startup tab to that exact name, including capital letters.\n- If there is none, the download or build failed. Check your version setting, then reinstall.\n\nModern Forge is a special case: it starts from argument files (unix_args.txt) and not from a single server.jar.",
      },
      {
        heading: "\"Invalid or corrupt jarfile\"",
        body: "The file exists but is not a real jar. Often the download address returned an error page, which was saved under the jar's name. A jar of only a few hundred bytes or a few kilobytes is a strong sign; open it in the editor and you may see HTML.\n\nDelete the file and reinstall, or download the jar from the project's official site and upload it with SFTP.",
      },
      {
        heading: "Check the version values",
        body: "On the Startup tab, a version such as latest or a specific number tells the installer what to download. A typo, a version that does not exist for that software, or a very new Minecraft release that the project does not support yet will make the install fail.\n\nIf latest fails right after a Minecraft update, enter the previous version number and reinstall.",
      },
      {
        heading: "Before you press Reinstall",
        body: "Reinstalling runs the install script again and can overwrite files. Download a backup first, or create one on the Backups tab, especially of your world folders, plugins and config files.\n\nThen go to Settings and choose Reinstall Server. Wait for it to finish before pressing Start.",
      },
      {
        heading: "The EULA stop is not an error",
        body: "A new Minecraft server stops with \"You need to agree to the EULA in order to run the server\". Read Mojang's EULA, then set eula=true in eula.txt (the panel may offer a button) and start again. The install worked.",
      },
      {
        heading: "What to send support",
        body: "If a reinstall does not help, open a ticket with the server name, the software and version selected, and the last lines of the console. Say what you changed before it broke. That is usually enough to tell a wrong setting from a download source that has changed.",
      },
    ],
  },
  {
    slug: "minecraft-java-version-errors",
    kind: "guide",
    category: "Minecraft Guide",
    title: "Which Java Version Does Your Minecraft Server Need?",
    summary: "Match Minecraft versions to Java 8, 17, 21 or 25, read UnsupportedClassVersionError messages and switch Java in the panel.",
    readTime: "6 min read",
    sections: [
      {
        heading: "Quick reference",
        body: "- Minecraft 1.8 to 1.16: Java 8 is the safe choice for old plugins and mods.\n- Minecraft 1.17: Java 16 or 17.\n- Minecraft 1.18 to 1.20.4: Java 17.\n- Minecraft 1.20.5 to 1.21.x: Java 21.\n- Minecraft 26.x: Java 25.\n\nPlugins and modpacks can be stricter than Minecraft itself. If a modpack page names a Java version, use that one.",
      },
      {
        heading: "How to change Java in the panel",
        body: "Open your server, go to the Startup tab and look for Docker Image. Pick the Java version, then restart the server. Your world and files are not changed by switching.\n\nIf the list does not contain the version you need, ask support.",
      },
      {
        heading: "UnsupportedClassVersionError",
        body: "This message means something was built for a newer Java than you are running. It names a class file version:\n\n- 52 = Java 8\n- 60 = Java 16\n- 61 = Java 17\n- 65 = Java 21\n- 69 = Java 25\n\nIf the error says a class was compiled with version 65 and your runtime only supports 61, switch from Java 17 to Java 21. If the file named is a plugin, that plugin is what needs the newer Java.",
      },
      {
        heading: "Too new can also break things",
        body: "Old servers do not always run on new Java. Old Forge and Sponge versions for 1.12.2, for example, expect Java 8 and can crash at startup on Java 17 or later. If an old server throws long errors about class loading right after you changed Java, go back down.",
      },
      {
        heading: "\"Unrecognized VM option\"",
        body: "Java refused to start because a startup flag does not exist in that Java version. A line such as Unrecognized VM option 'UseCompactObjectHeaders' means the flags, often added by the server software or a copied flag list, need a newer Java. Either switch to the newer Java image or remove the flag.\n\nCopy startup flags only from sources that say which Java version they are for.",
      },
      {
        heading: "Upgrading Minecraft safely",
        body: "1. Back up the whole server.\n2. Check that your essential plugins and mods support the new version.\n3. Change the Minecraft version and Java version together.\n4. Start once and read the console before letting players in.\n\nWorlds upgraded to a newer version cannot be safely opened by an older one, so the backup is your only way back.",
      },
    ],
  },
  {
    slug: "common-minecraft-server-console-errors",
    kind: "guide",
    category: "Minecraft Guide",
    title: "Common Minecraft Server Console Errors and What to Do",
    summary: "Read your console properly and fix port conflicts, out-of-memory crashes, watchdog stops, plugin errors and connection failures.",
    readTime: "8 min read",
    sections: [
      {
        heading: "Read from the first error, not the last",
        body: "A crash prints a long stack of lines. The useful part is near the first ERROR or Exception, and any line beginning with \"Caused by\". Lines starting with \"at\" only show where the code was. The file logs/latest.log holds the full text, and crash-reports holds details of hard crashes.",
      },
      {
        heading: "\"Failed to bind to port\"",
        body: "The server cannot open its port. Make sure server-ip in server.properties is empty or 0.0.0.0 and that server-port matches your assigned port. If a plugin such as a map, vote listener or Geyser was given the same port, move it to its own allocation.",
      },
      {
        heading: "OutOfMemoryError or the server is killed",
        body: "- java.lang.OutOfMemoryError: the server needed more memory than it was allowed.\n- The server stops with no Java error: the container reached its memory limit.\n\nLower view-distance, look for a plugin or mod using too much memory (a spark heap summary helps), restart on a schedule only as a stopgap, and upgrade the plan if usage stays high. Do not set Java's maximum memory to the full container size without headroom, because Java also uses memory outside the heap.",
      },
      {
        heading: "Watchdog: \"A single server tick took 60 seconds\"",
        body: "One tick froze so long that the server assumed it had crashed. The thread dump under the message usually names the plugin or action running at that moment. Common causes are generating many new chunks at once, a heavy world edit, a plugin waiting on a slow website or database, or very large entity farms.",
      },
      {
        heading: "Plugin errors",
        body: "\"Could not load plugin\" or \"Error occurred while enabling\" names the plugin. Check it supports your Minecraft and Java version and that its required dependencies are installed. To confirm a suspect, move its jar out of /plugins and restart. Avoid using /reload; restart instead.",
      },
      {
        heading: "Players cannot connect",
        body: "- \"Connection refused\": the server is not running, or the port is wrong.\n- \"Outdated client\" or \"Outdated server\": versions differ.\n- \"Failed to verify username\": online-mode is on and the player's account could not be checked.\n- Behind a Velocity proxy: forwarding mode and the secret must match on the proxy and every backend server.",
      },
      {
        heading: "Slow downloads and timeouts in the console",
        body: "Messages about failing to reach Mojang, a skin service or a plugin update server are often temporary network problems. They matter if they repeat for a long time or stop the server from starting. Note the host name in the message and include it when you open a ticket.",
      },
    ],
  },
  {
    slug: "linux-vps-performance-optimization",
    kind: "guide",
    category: "VPS Guide",
    title: "Linux VPS Optimisation and Troubleshooting Guide",
    summary: "Find what is slowing a Linux VPS: CPU, memory, disk, network and services, with the commands to check each one.",
    readTime: "8 min read",
    sections: [
      {
        heading: "Measure before you change anything",
        body: "Run these first and keep the output:\n\n- uptime: load average. Compare it with your number of vCPUs.\n- free -h: memory and swap. Look at \"available\", not \"free\".\n- df -h and df -i: disk space and file count limits.\n- top or htop: which processes use CPU and memory.\n- journalctl -p err -b: errors since the last boot.\n\nChange one thing at a time so you know what helped.",
      },
      {
        heading: "CPU",
        body: "A load average that stays above the vCPU count means work is queuing. Find the process with top. Check for cron jobs overlapping, a crash loop (systemctl --failed), or a process you do not recognise.\n\nAn unknown process using all CPU can be a miner placed through a weak password or an unpatched app. Investigate it before simply killing it, then change credentials.",
      },
      {
        heading: "Memory and swap",
        body: "Linux uses spare memory for cache, which is normal. Trouble starts when available memory is near zero and the kernel kills processes; journalctl -k | grep -i \"killed process\" shows this.\n\nA small swap file gives breathing room on low-memory plans but does not replace RAM:\n\nfallocate -l 2G /swapfile\nchmod 600 /swapfile\nmkswap /swapfile\nswapon /swapfile\n\nAdd it to /etc/fstab to keep it after a reboot.",
      },
      {
        heading: "Disk",
        body: "Find what is filling the disk:\n\ndu -xh --max-depth=1 / | sort -h\njournalctl --disk-usage\ndocker system df\n\nTrim old system logs with journalctl --vacuum-size=200M. Be careful with docker prune commands: they delete data you may still need.",
      },
      {
        heading: "Network",
        body: "Use ss -tulpn to see which programs listen on which ports. Test from outside the server, not only from localhost. If a service works locally but not remotely, check that it listens on 0.0.0.0 and that the firewall allows the port, including UDP for game servers.",
      },
      {
        heading: "Security basics that also protect performance",
        body: "- Apply updates regularly: apt update && apt upgrade.\n- Log in with SSH keys and turn off password login once keys work.\n- Allow only the ports you use. Open your SSH port before enabling a firewall.\n- Remove services you do not need.\n- Keep backups somewhere other than the VPS, and test restoring one.",
      },
    ],
  },
  {
    slug: "discord-bot-crash-troubleshooting",
    kind: "guide",
    category: "Bot Guide",
    title: "Why Your Discord Bot Keeps Crashing or Going Offline",
    summary: "Diagnose token errors, missing intents, missing packages, wrong start files, memory limits and rate limits on a hosted bot.",
    readTime: "7 min read",
    sections: [
      {
        heading: "Start with the console",
        body: "The first error after startup almost always explains the problem. Copy the whole message, including the file name and line number. Do not post it publicly without checking that it does not contain your token.",
      },
      {
        heading: "Token and login errors",
        body: "\"Improper token\" or \"TokenInvalid\" means the token is wrong, was reset, or has extra spaces or quotes. Create a new one in the Discord Developer Portal and store it in an environment file or panel variable, never in public code. A token that has been shared should be reset immediately.",
      },
      {
        heading: "Disallowed or missing intents",
        body: "\"Used disallowed intents\" means your code asks for an intent that is not enabled. In the Developer Portal, open your application, then Bot, and turn on the privileged intents you actually use (message content, server members, presence). If a bot is online but ignores messages, the message content intent is a common reason.",
      },
      {
        heading: "Missing packages and wrong start file",
        body: "- \"Cannot find module\" (Node.js): add the package to package.json and install again.\n- \"ModuleNotFoundError\" (Python): list it in requirements.txt.\n- \"No such file or directory\" at startup: the Startup tab points at a file that does not exist. Set it to your main file, for example index.js or main.py.\n\nAlso check that your runtime version is new enough for your library.",
      },
      {
        heading: "Memory limits",
        body: "A bot that dies after hours with no clear error may be running out of memory. Large caches of members and messages are the usual cause. Limit caching in your library settings, avoid keeping growing lists in variables, and store data in a database. Upgrade the plan only after checking for a leak.",
      },
      {
        heading: "Rate limits",
        body: "HTTP 429 responses mean you are calling Discord too fast. Do not retry in a tight loop. Let your library handle the wait, avoid editing messages every second, and register slash commands only when they change rather than on every start.",
      },
      {
        heading: "Keep it running safely",
        body: "Handle unhandled errors and log them, so one bad command does not end the process. Back up your database. Test changes on a second bot application before updating the live one.",
      },
    ],
  },
  {
    slug: "minecraft-server-optimization-checklist",
    kind: "guide",
    category: "Minecraft Guide",
    title: "Minecraft Server Optimisation Checklist: Settings That Matter",
    summary: "A practical order for reducing lag on Paper-based servers: profiling, view distance, pre-generation, mobs, redstone and plugins.",
    readTime: "8 min read",
    sections: [
      {
        heading: "Know what you are measuring",
        body: "A server aims for 20 ticks per second, which gives 50 milliseconds per tick (MSPT). If MSPT stays under 50, the server keeps up. High ping with good MSPT is a network or distance problem, not server lag.\n\nUse /spark health for a summary and /spark profiler start, followed by /spark profiler stop after a few minutes of normal play, to see what takes the time. Recent Paper builds include spark; otherwise install it as a plugin.",
      },
      {
        heading: "View and simulation distance",
        body: "These two lines in server.properties usually have the biggest effect:\n\n- view-distance: how far players see. Try 8 on a small plan.\n- simulation-distance: how far mobs, crops and redstone are active. Try 5 or 6.\n\nLower simulation distance first, since it saves the most work. Change, restart and compare MSPT.",
      },
      {
        heading: "Pre-generate your world",
        body: "Creating new terrain is one of the most expensive things a server does. Set a world border, then use a pre-generation plugin such as Chunky to build the area while few players are online:\n\n/chunky radius 3000\n/chunky start\n\nCheck your free disk space first, because larger areas need much more storage.",
      },
      {
        heading: "Mobs and entities",
        body: "In bukkit.yml, spawn-limits controls how many mobs can exist, and ticks-per controls how often spawning is tried. In spigot.yml, entity-activation-range reduces work for mobs far from players, and merge-radius combines dropped items and experience.\n\nReduce values gradually. Very low numbers break farms and make the world feel empty, so tell players what changed.",
      },
      {
        heading: "Redstone, hoppers and farms",
        body: "Large hopper chains and clocks that never stop are frequent causes of lag. The profiler shows whether block entities are expensive. Encourage players to build farms with an off switch, and set clear rules against lag machines.",
      },
      {
        heading: "Plugins",
        body: "Remove plugins you do not use. Prefer maintained ones that support your version. Plugins that scan every entity or block on a timer, or contact a database on the main thread, show up clearly in a profile. Avoid \"lag clearing\" plugins that delete items on a timer: they hide the cause and upset players.",
      },
      {
        heading: "Memory, flags and when to upgrade",
        body: "More RAM does not make a slow tick faster. Minecraft's main loop depends heavily on single-core speed. Use a startup preset in your panel if one is offered, and match Java to your Minecraft version.\n\nUpgrade when a profile shows normal gameplay filling the tick despite sensible settings, or when memory stays near its limit.",
      },
    ],
  },
];
