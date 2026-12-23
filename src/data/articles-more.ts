import type { Article } from "./articles";

export const MORE_ARTICLES: Article[] = [
  {
    "slug": "order-your-first-server",
    "kind": "guide",
    "category": "Billing",
    "title": "How to Order Your First Server",
    "summary": "From choosing a plan to a running service.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "1. Pick a plan",
        "body": "Press Order Now on the plan you want. Choose the server software or game if the plan asks for it, then press Checkout."
      },
      {
        "heading": "2. Review your cart",
        "body": "Check the plan and price, apply a coupon if you have one, and continue. You will be asked to sign in or create an account."
      },
      {
        "heading": "3. Pay the invoice",
        "body": "Open the invoice, press Pay Now and pick a method: UPI / FamPay for INR, or the Discord option for other payment methods."
      },
      {
        "heading": "4. Find your service",
        "body": "Once payment is confirmed, the service appears under Services in the client area. Game, bot and web servers are managed at panel.treemchost.pro."
      }
    ]
  },
  {
    "slug": "pay-invoices-and-renew",
    "kind": "guide",
    "category": "Billing",
    "title": "Paying Invoices and Renewing Services",
    "summary": "Where unpaid invoices live and what to do if a payment does not show.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Find unpaid invoices",
        "body": "The client area dashboard lists unpaid invoices. You can also open the Invoices page, which keeps past invoices and lets you download a PDF."
      },
      {
        "heading": "Pay by UPI or FamPay",
        "body": "Open the invoice, press Pay Now, select UPI / FamPay and follow the instructions on screen. Pay the exact amount shown."
      },
      {
        "heading": "If the invoice stays pending",
        "body": "Do not pay a second time. Open a ticket with the invoice number and your payment reference so the team can check it."
      },
      {
        "heading": "Renewals",
        "body": "Your service page shows the renewal date. Pay the renewal invoice before that date to avoid interruption. See the refund and terms pages for policy details."
      }
    ]
  },
  {
    "slug": "open-a-support-ticket",
    "kind": "guide",
    "category": "Billing",
    "title": "How to Open a Support Ticket That Gets Solved Quickly",
    "summary": "What to include so the team can help on the first reply.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Create the ticket",
        "body": "In the client area open Tickets, press Create Ticket, choose a priority and select the affected service."
      },
      {
        "heading": "Include the details",
        "body": "Say what you did, what you expected and what happened. Add the time it happened, the exact error text and a screenshot or log file."
      },
      {
        "heading": "Keep secrets out",
        "body": "Never post passwords, bot tokens or private keys in a ticket or in Discord. Staff do not need them."
      }
    ]
  },
  {
    "slug": "game-panel-basics",
    "kind": "guide",
    "category": "Game Panel",
    "title": "Game Panel Basics: Console, Power and Files",
    "summary": "Find your way around the panel at panel.treemchost.pro.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Console",
        "body": "The console shows live server output. Start, Restart and Stop control the server. Use Kill only when Stop does not work, because unsaved data can be lost."
      },
      {
        "heading": "Files",
        "body": "The Files tab lets you upload, edit, rename and archive files in the browser. Stop the server before replacing world folders or databases."
      },
      {
        "heading": "Startup and settings",
        "body": "Startup holds the variables your server software uses. Settings shows your SFTP address and lets you rename the server."
      },
      {
        "heading": "Network",
        "body": "The Network tab lists the address and ports assigned to your server."
      }
    ]
  },
  {
    "slug": "upload-files-with-sftp",
    "kind": "guide",
    "category": "Game Panel",
    "title": "Upload Files with SFTP",
    "summary": "Move large worlds, modpacks and projects without browser limits.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "1. Get your connection details",
        "body": "In the panel open your server, then Settings. Copy the SFTP address and username shown there. The password is your panel password."
      },
      {
        "heading": "2. Connect",
        "body": "Use FileZilla or WinSCP. Choose the SFTP protocol (not plain FTP) and enter the host, port, username and password."
      },
      {
        "heading": "3. Transfer safely",
        "body": "Stop the server first, upload, then start it again and read the console for errors."
      }
    ]
  },
  {
    "slug": "backups-and-google-drive",
    "kind": "guide",
    "category": "Game Panel",
    "title": "Back Up Your Server (Panel and Google Drive)",
    "summary": "Keep copies you can restore when something goes wrong.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Create a backup",
        "body": "Open the Backups tab and create a backup before updates, plugin changes or world edits. The number of backups depends on your plan."
      },
      {
        "heading": "Copy to Google Drive",
        "body": "Where Drive backups are available on your server, connect them from the panel so copies are stored in Google Drive on a schedule."
      },
      {
        "heading": "Restore carefully",
        "body": "Restoring replaces files with the older copy. Stop the server first and take a fresh backup if the current files still matter."
      }
    ]
  },
  {
    "slug": "schedules-and-auto-restarts",
    "kind": "guide",
    "category": "Game Panel",
    "title": "Schedule Restarts, Commands and Backups",
    "summary": "Automate routine maintenance.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Create a schedule",
        "body": "Open Schedules, create one and set its time using cron fields. For a daily 5:00 restart use minute 0 and hour 5."
      },
      {
        "heading": "Add tasks",
        "body": "Add a console command such as say Restarting in 1 minute, then a power action to restart with a 60 second delay."
      },
      {
        "heading": "Test it",
        "body": "Use Run Now once and watch the console to confirm each task works."
      }
    ]
  },
  {
    "slug": "add-subusers-safely",
    "kind": "guide",
    "category": "Game Panel",
    "title": "Give Friends or Staff Access Safely",
    "summary": "Share management without sharing your password.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Invite a user",
        "body": "Open the Users tab, add their email address and tick only the permissions they need."
      },
      {
        "heading": "Limit risk",
        "body": "Console, file and backup permissions are powerful. Review the list regularly and remove people who no longer help run the server."
      }
    ]
  },
  {
    "slug": "use-server-databases",
    "kind": "guide",
    "category": "Game Panel",
    "title": "Create and Use a Database",
    "summary": "Connect plugins or web apps to MySQL.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Create it",
        "body": "Open the Databases tab and create a database, if your plan includes one."
      },
      {
        "heading": "Connect",
        "body": "Copy the host, port, database name, username and password into your plugin or app configuration, then restart."
      },
      {
        "heading": "Protect it",
        "body": "Keep the password out of public repositories and screenshots."
      }
    ]
  },
  {
    "slug": "change-minecraft-version",
    "kind": "guide",
    "category": "Minecraft Guide",
    "title": "Change Your Minecraft Version or Server Software",
    "summary": "Switch between Paper, Purpur, Fabric and more without losing your world.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Back up first",
        "body": "Create a backup. Moving a world to an older Minecraft version is not supported and can corrupt it."
      },
      {
        "heading": "Pick the version",
        "body": "Open the Version tab, choose the software, version and build, and install."
      },
      {
        "heading": "Check compatibility",
        "body": "After starting, read the console. Update any plugin or mod that reports an unsupported version."
      },
      {
        "heading": "Accept the EULA",
        "body": "If the server stops and mentions the EULA, read Mojang’s EULA and, if you agree, set eula=true in eula.txt."
      }
    ]
  },
  {
    "slug": "install-minecraft-plugins",
    "kind": "guide",
    "category": "Minecraft Guide",
    "title": "Install Plugins on Paper, Purpur or Spigot",
    "summary": "Add features the safe way.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Install",
        "body": "Use the Plugins tab where available, or upload the .jar into the /plugins folder."
      },
      {
        "heading": "Restart",
        "body": "Restart the server instead of using /reload, which often leaves plugins in a broken state."
      },
      {
        "heading": "Troubleshoot",
        "body": "Run /plugins. Red names failed to load; the console shows why, usually a wrong version or a missing dependency."
      }
    ]
  },
  {
    "slug": "install-mods-and-modpacks",
    "kind": "guide",
    "category": "Minecraft Guide",
    "title": "Set Up Forge, Fabric and Modpacks",
    "summary": "Run modded Minecraft smoothly.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Choose the loader",
        "body": "Match the loader and Minecraft version to the modpack. Forge mods and Fabric mods are not interchangeable."
      },
      {
        "heading": "Install",
        "body": "Use the Mods or Modpacks tab where available, or upload the server pack by SFTP."
      },
      {
        "heading": "Memory",
        "body": "Large packs commonly need 6 GB or more. Remove client-only mods if the server crashes while loading."
      }
    ]
  },
  {
    "slug": "whitelist-ops-and-player-management",
    "kind": "guide",
    "category": "Minecraft Guide",
    "title": "Whitelist, Operators and Player Management",
    "summary": "Control who can join and what they can do.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Whitelist",
        "body": "Run whitelist on, then whitelist add PlayerName in the console."
      },
      {
        "heading": "Operators",
        "body": "op PlayerName grants full control, so give it only to people you trust. Use deop to remove it."
      },
      {
        "heading": "Players tab",
        "body": "Where available, the Players tab lets you view and manage players from the browser."
      }
    ]
  },
  {
    "slug": "upload-an-existing-world",
    "kind": "guide",
    "category": "Minecraft Guide",
    "title": "Move an Existing World to Your Server",
    "summary": "Bring your single-player or old host world with you.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Prepare",
        "body": "Zip the world folder. Paper and Spigot keep the Nether and End in separate world_nether and world_the_end folders."
      },
      {
        "heading": "Upload",
        "body": "Stop the server, upload by SFTP or the Files tab, extract, and set level-name in server.properties to the folder name."
      },
      {
        "heading": "Start",
        "body": "Start the server and watch the console while the world is converted."
      }
    ]
  },
  {
    "slug": "velocity-proxy-network",
    "kind": "guide",
    "category": "Minecraft Guide",
    "title": "Build a Server Network with Velocity",
    "summary": "Connect a lobby and game servers behind one address.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Create the servers",
        "body": "Order a proxy server using Velocity and one server for each backend such as lobby and survival."
      },
      {
        "heading": "Configure Velocity",
        "body": "In velocity.toml list each backend address and port under servers, and use modern forwarding."
      },
      {
        "heading": "Secure the backends",
        "body": "On Paper enable Velocity support in config/paper-global.yml with the same forwarding secret and set online-mode=false. Without the secret, offline-mode backends can be impersonated, so check it carefully."
      }
    ]
  },
  {
    "slug": "bedrock-dedicated-server",
    "kind": "guide",
    "category": "Minecraft Guide",
    "title": "Run a Bedrock Dedicated Server",
    "summary": "Host for phones, consoles and Windows Bedrock players.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Order",
        "body": "Choose Bedrock Dedicated as the software when ordering a Minecraft plan."
      },
      {
        "heading": "Configure",
        "body": "Edit server.properties for the name, game mode, difficulty and player limit, then restart."
      },
      {
        "heading": "Join",
        "body": "In Minecraft add a server using the address and port from the Network tab."
      }
    ]
  },
  {
    "slug": "rust-server-setup",
    "kind": "guide",
    "category": "Game Guide",
    "title": "Rust Server Setup, Plugins and Wipes",
    "summary": "Get a Rust server ready for players.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "First start",
        "body": "The first start downloads the game and generates the map, which takes a while. Watch the console."
      },
      {
        "heading": "Settings",
        "body": "Set the server name, description, map size and seed in Startup."
      },
      {
        "heading": "Plugins",
        "body": "Plugins need uMod/Oxide. Use the Rust Plugins tab where available."
      },
      {
        "heading": "Wipes",
        "body": "Back up first, then plan wipes with the Wipe Scheduler tab where available and tell players the schedule."
      }
    ]
  },
  {
    "slug": "source-game-servers",
    "kind": "guide",
    "category": "Game Guide",
    "title": "Host Counter-Strike, Garry’s Mod, TF2 and Insurgency",
    "summary": "Common steps for Source engine servers.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Choose the game",
        "body": "Pick the game when ordering a Source plan."
      },
      {
        "heading": "Server token",
        "body": "Public listing often requires a Game Server Login Token from Steam. Add it in Startup if your game asks for one, and keep it private."
      },
      {
        "heading": "Configure",
        "body": "Edit server.cfg for the server name, passwords and rules, then restart."
      },
      {
        "heading": "Connect",
        "body": "In the game console type connect followed by the address and port from the Network tab."
      }
    ]
  },
  {
    "slug": "ark-server-setup",
    "kind": "guide",
    "category": "Game Guide",
    "title": "Set Up an ARK: Survival Evolved Server",
    "summary": "Name, passwords and saves.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Install",
        "body": "The first start downloads a large amount of data. Give it time."
      },
      {
        "heading": "Configure",
        "body": "Set the session name, server password and admin password in Startup. Game rules live in GameUserSettings.ini."
      },
      {
        "heading": "Protect saves",
        "body": "Back up the saved folder regularly and before updates."
      }
    ]
  },
  {
    "slug": "python-bot-hosting",
    "kind": "guide",
    "category": "Bot Guide",
    "title": "Host a Python Discord or Telegram Bot",
    "summary": "Run your Python bot around the clock.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Prepare",
        "body": "Include requirements.txt and note your main file name."
      },
      {
        "heading": "Upload and configure",
        "body": "Upload by SFTP, set the main file in Startup and keep your token in a .env file or startup variable."
      },
      {
        "heading": "Start",
        "body": "Start the server and read the console. A ModuleNotFoundError means a package is missing from requirements.txt."
      }
    ]
  },
  {
    "slug": "lavalink-music-server",
    "kind": "guide",
    "category": "Bot Guide",
    "title": "Run a Lavalink Server for Music Bots",
    "summary": "Separate audio processing from your bot.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Order",
        "body": "Choose Lavalink as the bot hosting software."
      },
      {
        "heading": "Configure",
        "body": "In application.yml set a strong password and use the port assigned in the Network tab."
      },
      {
        "heading": "Connect your bot",
        "body": "Give your bot library the server address, port and password, then check the Lavalink console for the connection."
      }
    ]
  },
  {
    "slug": "deploy-a-website",
    "kind": "guide",
    "category": "Web Guide",
    "title": "Deploy a Website: PHP, Static or Node.js",
    "summary": "Choose the right web software and go live.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Choose software",
        "body": "PHP-FPM + Nginx for PHP sites, Nginx Static for plain HTML or built front ends, Node.js Web / Next.js for Node apps, LumenWeb for Lumen projects."
      },
      {
        "heading": "Upload",
        "body": "Upload by SFTP or the Files tab. Check the console or Startup tab for the folder your software serves."
      },
      {
        "heading": "Domain",
        "body": "Point your domain’s DNS to your server. Open a ticket if you need help with the address or HTTPS."
      }
    ]
  },
  {
    "slug": "wordpress-on-web-hosting",
    "kind": "guide",
    "category": "Web Guide",
    "title": "Install WordPress on PHP Web Hosting",
    "summary": "A clean manual install.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Create a database",
        "body": "Create one in the Databases tab and keep the details."
      },
      {
        "heading": "Upload WordPress",
        "body": "Download it from wordpress.org, upload it to your web root and open your site to run the installer."
      },
      {
        "heading": "Secure it",
        "body": "Use a strong admin password, keep themes and plugins updated and back up before updating."
      }
    ]
  },
  {
    "slug": "connect-to-linux-vps",
    "kind": "guide",
    "category": "VPS Guide",
    "title": "Connect to Your Linux VPS for the First Time",
    "summary": "Find your login and connect with SSH.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Get the details",
        "body": "Open the VPS service in the client area and use the login details and VPS panel link shown there. If they are missing, open a ticket."
      },
      {
        "heading": "Connect",
        "body": "From a terminal run ssh user@your-server-ip with your username and address."
      },
      {
        "heading": "Change the password",
        "body": "Run passwd after your first login, then set up SSH keys."
      }
    ]
  },
  {
    "slug": "install-docker-on-ubuntu",
    "kind": "guide",
    "category": "VPS Guide",
    "title": "Install Docker on an Ubuntu VPS",
    "summary": "Run apps in containers.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Install",
        "body": "Run: apt update && apt install -y docker.io docker-compose-v2"
      },
      {
        "heading": "Test",
        "body": "Run: docker run --rm hello-world"
      },
      {
        "heading": "Be careful with ports",
        "body": "Ports published by Docker can bypass UFW rules. Bind private services to 127.0.0.1, for example -p 127.0.0.1:3306:3306."
      }
    ]
  },
  {
    "slug": "nginx-and-ssl-on-vps",
    "kind": "guide",
    "category": "VPS Guide",
    "title": "Host a Site with Nginx and Free HTTPS",
    "summary": "Serve your domain with a Let’s Encrypt certificate.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Point DNS",
        "body": "Create an A record for your domain pointing to your VPS IP."
      },
      {
        "heading": "Install",
        "body": "Run: apt update && apt install -y nginx certbot python3-certbot-nginx"
      },
      {
        "heading": "Get a certificate",
        "body": "Allow web traffic with ufw allow \"Nginx Full\", then run certbot --nginx -d example.com using your own domain."
      }
    ]
  },
  {
    "slug": "use-a-vds",
    "kind": "guide",
    "category": "VDS Guide",
    "title": "Getting Started with an India VDS",
    "summary": "Make the most of dedicated vCores.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Secure first",
        "body": "Update the system, set up SSH keys and a firewall before installing apps."
      },
      {
        "heading": "Plan resources",
        "body": "Dedicated cores suit busy databases, game networks and build jobs. Watch usage with htop."
      },
      {
        "heading": "Back up off the server",
        "body": "Keep copies somewhere else; a backup on the same disk does not protect you."
      }
    ]
  },
  {
    "slug": "connect-to-windows-rdp",
    "kind": "guide",
    "category": "RDP Guide",
    "title": "Connect to Windows RDP from PC, Mac or Phone",
    "summary": "Sign in and secure your desktop.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Connect",
        "body": "On Windows open Remote Desktop Connection. On Mac, Android or iOS use Microsoft’s remote desktop app (Windows App). Enter the IP and login from your service."
      },
      {
        "heading": "Secure",
        "body": "Change the Administrator password, install Windows updates and never reuse that password."
      },
      {
        "heading": "Disconnect or sign out",
        "body": "Closing the window leaves programs running. Signing out closes them."
      }
    ]
  },
  {
    "slug": "paper-vs-purpur-vs-fabric-vs-forge",
    "kind": "blog",
    "category": "Minecraft",
    "title": "Paper, Purpur, Fabric or Forge: Which to Pick?",
    "summary": "Choose server software based on what you want to run.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Paper",
        "body": "A fast plugin server and the usual choice for survival and minigames."
      },
      {
        "heading": "Purpur",
        "body": "Built on Paper with many more gameplay settings."
      },
      {
        "heading": "Fabric and Forge",
        "body": "For mods. Pick whichever loader your mods are made for."
      },
      {
        "heading": "Vanilla, Spigot and proxies",
        "body": "Vanilla is the official experience. Spigot runs plugins but Paper is usually faster. Velocity and BungeeCord join several servers into a network."
      }
    ]
  },
  {
    "slug": "intel-vs-amd-for-minecraft",
    "kind": "blog",
    "category": "Minecraft",
    "title": "Intel Xeon or AMD EPYC for Your Minecraft Server?",
    "summary": "How to choose between our two Minecraft ranges.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Start with your workload",
        "body": "Minecraft’s main game loop relies heavily on single-core performance, and memory needs grow with players, worlds and mods."
      },
      {
        "heading": "Budget range",
        "body": "Intel Xeon plans start at ₹89 per month and suit small and medium survival servers."
      },
      {
        "heading": "Performance range",
        "body": "AMD EPYC plans start at ₹119 per month and are aimed at heavier plugin sets and modpacks. Some locations can be out of stock."
      },
      {
        "heading": "Still unsure?",
        "body": "Use the plan finder on the pricing page, or start small and ask the team about upgrading."
      }
    ]
  },
  {
    "slug": "why-your-server-lags",
    "kind": "blog",
    "category": "Minecraft",
    "title": "Why Is My Server Lagging?",
    "summary": "Tell server lag apart from network lag.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Check TPS and MSPT",
        "body": "On Paper use /tps and /mspt. A healthy server holds 20 TPS with MSPT under 50."
      },
      {
        "heading": "Find the cause",
        "body": "Use the spark profiler to see which plugins, entities or chunks take the time."
      },
      {
        "heading": "Network lag",
        "body": "If TPS is fine but actions feel delayed, compare player ping and consider a closer location."
      }
    ]
  },
  {
    "slug": "choosing-bot-hosting-plan",
    "kind": "blog",
    "category": "Bots",
    "title": "Which Bot Hosting Plan Do You Need?",
    "summary": "BOT 1, BOT 2 or BOT 3.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "BOT 1 — ₹49",
        "body": "1 GB RAM and 50% vCPU for a small bot."
      },
      {
        "heading": "BOT 2 — ₹79",
        "body": "2 GB RAM and 100% vCPU for bots in more servers or with a database library and caching."
      },
      {
        "heading": "BOT 3 — ₹149",
        "body": "4 GB RAM and 200% vCPU for large bots or Lavalink."
      }
    ]
  },
  {
    "slug": "web-hosting-or-vps",
    "kind": "blog",
    "category": "Web",
    "title": "Web Hosting or a VPS for Your Website?",
    "summary": "Pick the simplest option that fits.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Web hosting",
        "body": "From ₹59 per month, managed through the game panel with ready-made web software. Good for portfolios, small sites and simple apps."
      },
      {
        "heading": "VPS",
        "body": "From ₹359 per month with root access. Choose it if you need Docker, custom services or full control, and can maintain the system yourself."
      }
    ]
  },
  {
    "slug": "vps-vs-vds",
    "kind": "blog",
    "category": "VPS & VDS",
    "title": "VPS vs VDS: What Is the Difference?",
    "summary": "When dedicated vCores are worth it.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "VPS",
        "body": "Your own virtual machine at a lower price, good for most projects."
      },
      {
        "heading": "VDS",
        "body": "Our India VDS plans list dedicated vCores, from ₹1,699 per month, for steady heavy load."
      },
      {
        "heading": "How to decide",
        "body": "If your app keeps the CPU busy for long periods, look at VDS. Otherwise start with a VPS."
      }
    ]
  },
  {
    "slug": "rust-hosting-guide",
    "kind": "blog",
    "category": "Games",
    "title": "Picking a Rust Server Plan",
    "summary": "Starter or Pro.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Rust Starter — from ₹349",
        "body": "8 GB RAM, 200% CPU and 40 GB NVMe, suited to smaller communities and maps."
      },
      {
        "heading": "Rust Pro — from ₹649",
        "body": "16 GB RAM and 400% CPU for bigger maps, more players and more plugins."
      },
      {
        "heading": "Keep it healthy",
        "body": "Smaller maps, scheduled restarts and a short plugin list all help performance."
      }
    ]
  },
  {
    "slug": "keep-your-server-secure",
    "kind": "blog",
    "category": "Security",
    "title": "Seven Habits That Keep Your Server Safe",
    "summary": "Simple steps that prevent most incidents.",
    "readTime": "2 min read",
    "sections": [
      {
        "heading": "Accounts",
        "body": "Use a unique strong password, turn on two-factor authentication and do not share logins."
      },
      {
        "heading": "Software",
        "body": "Update regularly and install plugins, mods and packages only from sources you trust."
      },
      {
        "heading": "Access and backups",
        "body": "Give staff the fewest permissions needed, protect tokens, and keep tested backups."
      }
    ]
  }
];
