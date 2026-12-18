/* MacWeb Games: a game library plus cloud play. Every game opens in a frame that goes through the Scramjet proxy
   (Settings > Proxy > "Games through proxy"). Add or edit games in the LIST below. */
(() => {
const G = (id, name, cat, url, desc, hue, tag) => ({ id, name, cat, url, desc, hue, tag });
/* cat: cloud (streamed from a data centre) | arcade (open-source or free HTML5) | online (multiplayer, official sites) | portal (big free game sites) | puzzle (word, logic, cards, quizzes) | pc (DOS and Windows PC classics) */
const LIST = [
  G('geforce', 'GeForce NOW', 'cloud', 'https://play.geforcenow.com/mall/', 'Stream PC games you own from Steam, Epic, Ubisoft and more. A free tier exists.', 100, 'NVIDIA account'),
  G('xcloud', 'Xbox Cloud Gaming', 'cloud', 'https://www.xbox.com/play', 'Stream Xbox games in the browser. Free-to-play titles need only a Microsoft account.', 135, 'Microsoft account'),
  G('luna', 'Amazon Luna', 'cloud', 'https://luna.amazon.com/', 'A rotating catalogue of streamed games, included with Prime.', 200, 'Amazon account'),
  G('boost', 'Boosteroid', 'cloud', 'https://cloud.boosteroid.com/', 'Browser-first cloud PC gaming that connects to your Steam and Epic libraries.', 15, 'Paid plan'),
  G('airgpu', 'AirGPU', 'cloud', 'https://airgpu.com/', 'Rent a cloud gaming PC and stream your own PC games. Availability and cost depend on the plan.', 220, 'Paid cloud PC'),
  G('shadow', 'Shadow PC', 'cloud', 'https://shadow.tech/', 'A full Windows gaming PC streamed to your browser or supported app. Subscription required.', 245, 'Paid cloud PC'),
  G('fortnite-cloud', 'Fortnite (Cloud)', 'cloud', 'https://www.xbox.com/play/games/fortnite/BT5P2X999VH2', 'Play Fortnite through Xbox Cloud Gaming where the service and school network allow it.', 48, 'Free-to-play · Microsoft account'),
  G('rocket-league-cloud', 'Rocket League (Cloud)', 'cloud', 'https://play.geforcenow.com/', 'Stream the PC version through GeForce NOW where supported; availability and account requirements vary.', 12, 'GeForce NOW'),
  G('minecraft-classic', 'Minecraft Classic', 'online', 'https://classic.minecraft.net/', 'A lightweight browser version of classic Minecraft. Best with a keyboard and mouse.', 115, 'Sandbox'),
  G('bloxd', 'Bloxd.io', 'online', 'https://bloxd.io/', 'Block-building, parkour and multiplayer modes that run in a browser.', 35, 'Sandbox · Multiplayer'),
  G('polytrack', 'PolyTrack', 'online', 'https://polytrack.com/', 'A fast low-poly time-trial racing game playable in a modern browser.', 195, 'Racing'),
  G('venge', 'Venge.io', 'online', 'https://venge.io/', 'Browser-based multiplayer arena shooter; performance depends on the Chromebook.', 5, 'Multiplayer'),
  G('1v1lol', '1v1.LOL', 'online', 'https://1v1.lol/', 'Browser-based building and arena practice modes.', 275, 'Action'),
  G('krunker', 'Krunker', 'online', 'https://krunker.io/', 'Fast browser FPS with low-detail graphics and customizable controls.', 45, 'Multiplayer'),
  G('gartic', 'Gartic Phone', 'online', 'https://garticphone.com/', 'A party drawing and guessing game that works in a browser.', 320, 'Party'),
  G('geo', 'GeoGuessr', 'online', 'https://www.geoguessr.com/', 'Explore geography guessing challenges; some modes require an account or subscription.', 155, 'Puzzle'),
  G('chess', 'Chess.com', 'online', 'https://www.chess.com/play', 'Play chess against friends or the computer in a browser.', 130, 'Strategy'),
  G('retrobowl', 'Retro Bowl', 'online', 'https://www.retrobowl.com/', 'A lightweight retro-style American football game.', 25, 'Sports'),
  G('moto', 'Moto X3M', 'portal', 'https://poki.com/en/g/moto-x3m', 'Physics-based motorcycle racing hosted on Poki.', 18, 'Racing'),
  G('subway', 'Subway Surfers', 'portal', 'https://poki.com/en/g/subway-surfers', 'A browser-hosted version of the endless runner on Poki.', 48, 'Arcade'),
  G('slope', 'Slope', 'portal', 'https://poki.com/en/g/slope', 'A fast 3D rolling-ball reflex game hosted on Poki.', 205, 'Arcade'),
  G('drift', 'Drift Hunters', 'portal', 'https://www.crazygames.com/game/drift-hunters', 'A browser-based 3D drifting game; lower graphics settings may help on Chromebooks.', 210, 'Racing'),
  G('basket', 'Basketball Stars', 'portal', 'https://www.crazygames.com/game/basketball-stars', 'A quick browser basketball game with one-on-one matches.', 15, 'Sports'),
  G('shell', 'Shell Shockers', 'online', 'https://shellshock.io/', 'Egg-shaped first-person shooter.', 45, 'Shooter'),
  G('2048', '2048', 'arcade', 'https://play2048.co/', 'Slide tiles and merge them to reach 2048. Open source.', 38, 'Puzzle'),
  G('hextris', 'Hextris', 'arcade', 'https://hextris.github.io/hextris/', 'Fast Tetris-style puzzle on a rotating hexagon. Open source.', 260, 'Puzzle'),
  G('tetris', 'Custom Tetris', 'arcade', 'https://ondras.github.io/custom-tetris/', 'Tetris with rules and board size you can change. Open source.', 180, 'Puzzle'),
  G('clumsy', 'Clumsy Bird', 'arcade', 'https://ellisonleao.github.io/clumsy-bird/', 'A Flappy Bird clone made with melonJS. Open source.', 55, 'Arcade'),
  G('astray', 'Astray', 'arcade', 'https://wwwtyro.github.io/Astray/', 'Roll a ball through a 3D maze. Open source.', 215, 'Maze'),
  G('hexgl', 'HexGL', 'arcade', 'https://hexgl.bkcore.com/play/', 'Futuristic 3D racing in WebGL. Open source.', 330, 'Racing'),
  G('lichess', 'Lichess', 'online', 'https://lichess.org/', 'Free, open-source chess against people or the computer.', 30, 'Chess'),
  G('tetrio', 'TETR.IO', 'online', 'https://tetr.io/', 'Competitive multiplayer block stacking.', 285, 'Multiplayer'),
  G('slither', 'Slither.io', 'online', 'https://slither.io/', 'Grow your snake by eating glowing dots and trapping rivals.', 145, 'Multiplayer'),
  G('agar', 'Agar.io', 'online', 'https://agar.io/', 'Eat smaller cells, avoid bigger ones.', 165, 'Multiplayer'),
  G('skribbl', 'skribbl.io', 'online', 'https://skribbl.io/', 'Draw and guess with friends or strangers.', 320, 'Party'),
  G('cookie', 'Cookie Clicker', 'online', 'https://orteil.dashnet.org/cookieclicker/', 'The original idle game. Bake cookies, buy grandmas.', 28, 'Idle'),
  G('alchemy', 'Little Alchemy 2', 'online', 'https://littlealchemy2.com/', 'Combine elements to discover 700 new ones.', 190, 'Puzzle'),
  G('itch', 'itch.io: browser games', 'portal', 'https://itch.io/games/html5/free', 'Thousands of free indie games that run in the browser.', 350, 'Indie'),
  G('poki', 'Poki', 'portal', 'https://poki.com/', 'Free browser games from many studios.', 205, 'Portal'),
  G('crazy', 'CrazyGames', 'portal', 'https://www.crazygames.com/', 'Free browser games, from casual to multiplayer.', 275, 'Portal'),
  G('ng', 'Newgrounds', 'portal', 'https://www.newgrounds.com/games', 'Community-made games and animations since 1995.', 25, 'Portal')
];

/* More built-in games, written as [id, name, category, address, description, tag]. These are well-known sites; open
   "Check links" in the sidebar to see which ones answer through the proxy from where you run MacWeb. */
const MORE = [
  /* word and puzzle */
  ['wordle','Wordle','puzzle','https://www.nytimes.com/games/wordle/index.html','Guess the five-letter word in six tries.','Word'],
  ['connections','Connections','puzzle','https://www.nytimes.com/games/connections','Group sixteen words into four hidden categories.','Word'],
  ['strands','Strands','puzzle','https://www.nytimes.com/games/strands','Find the theme words in a letter grid.','Word'],
  ['minicross','The Mini Crossword','puzzle','https://www.nytimes.com/crosswords/game/mini','A quick daily crossword.','Word'],
  ['spellingbee','Spelling Bee','puzzle','https://www.nytimes.com/puzzles/spelling-bee','Make words from seven letters.','Word'],
  ['quordle','Quordle','puzzle','https://www.merriam-webster.com/games/quordle/','Solve four Wordle boards at once.','Word'],
  ['absurdle','Absurdle','puzzle','https://absurdle.online/','An evil Wordle that changes its answer to dodge you.','Word'],
  ['semantle','Semantle','puzzle','https://semantle.com/','Find the secret word by meaning, not spelling.','Word'],
  ['squaredle','Squaredle','puzzle','https://squaredle.app/','Find words in a square of letters.','Word'],
  ['globle','Globle','puzzle','https://globle-game.com/','Find the mystery country on a globe.','Geography'],
  ['worldle','Worldle','puzzle','https://worldle.teuteuf.fr/','Guess the country from its outline.','Geography'],
  ['sudoku','Sudoku.com','puzzle','https://sudoku.com/','Classic number puzzles at several levels.','Logic'],
  ['nytsudoku','NYT Sudoku','puzzle','https://www.nytimes.com/puzzles/sudoku','Daily sudoku puzzles.','Logic'],
  ['minesweeper','Minesweeper Online','puzzle','https://minesweeper.online/','Clear the board without hitting a mine.','Logic'],
  ['solitaire','Solitaire','puzzle','https://cardgames.io/solitaire/','Klondike solitaire in the browser.','Cards'],
  ['spades','Spades','puzzle','https://cardgames.io/spades/','Trick-taking card game against the computer.','Cards'],
  ['hearts','Hearts','puzzle','https://cardgames.io/hearts/','Avoid the hearts and the queen of spades.','Cards'],
  ['freecell','FreeCell','puzzle','https://cardgames.io/freecell/','Solitaire where every deal can be solved.','Cards'],
  ['mahjong','Mahjong Solitaire','puzzle','https://www.mahjong.com/','Match tiles to clear the board.','Tiles'],
  ['tictactoe','Tic Tac Toe','puzzle','https://playtictactoe.org/','Against the computer or a friend.','Classic'],
  ['connect4','Connect 4','puzzle','https://www.mathsisfun.com/games/connect4.html','Line up four in a row.','Classic'],
  ['checkers','Checkers','puzzle','https://www.247checkers.com/','Play draughts against the computer.','Classic'],
  ['backgammon','Backgammon','puzzle','https://www.247backgammon.org/','Race your checkers home.','Classic'],
  ['dominoes','Dominoes','puzzle','https://www.247dominoes.com/','Match the ends and empty your hand.','Classic'],
  ['ogo','Go (Online-Go)','puzzle','https://online-go.com/','The ancient board game, with people from everywhere.','Strategy'],
  ['rubik','Rubik\'s Cube','puzzle','https://ruwix.com/online-puzzle-simulators/','Twisty cube and puzzle simulators.','Logic'],
  ['cstimer','csTimer','puzzle','https://cstimer.net/','A cube timer with scrambles.','Tool'],
  ['wikigame','The Wiki Game','puzzle','https://www.thewikigame.com/','Race from one Wikipedia page to another.','Trivia'],
  ['sporcle','Sporcle','puzzle','https://www.sporcle.com/','Trivia and quiz games on every subject.','Trivia'],
  ['typeracer','TypeRacer','puzzle','https://play.typeracer.com/','Race other people by typing.','Typing'],
  ['monkeytype','Monkeytype','puzzle','https://monkeytype.com/','A clean typing test.','Typing'],
  ['nitrotype','Nitro Type','puzzle','https://www.nitrotype.com/','Typing races with cars.','Typing'],
  ['infinitecraft','Infinite Craft','puzzle','https://neal.fun/infinite-craft/','Combine elements to make anything.','Sandbox'],
  ['passwordgame','The Password Game','puzzle','https://neal.fun/password-game/','Pick a password that follows ever stranger rules.','Puzzle'],
  ['trolley','Absurd Trolley Problems','puzzle','https://neal.fun/absurd-trolley-problems/','Silly moral choices.','Puzzle'],
  ['perfectcircle','Perfect Circle','puzzle','https://neal.fun/perfect-circle/','Draw a perfect circle.','Skill'],
  ['jigsaw','Jigsaw Explorer','puzzle','https://jigex.com/','Online jigsaw puzzles.','Puzzle'],
  ['codenames','Codenames','puzzle','https://codenames.game/','The word-clue party game, with friends.','Party'],
  ['jklm','JKLM.fun','puzzle','https://jklm.fun/','Bomb Party and other word games with friends.','Party'],
  ['gimkit','Gimkit','puzzle','https://www.gimkit.com/','Quiz games.','Quiz'],
  ['kahoot','Kahoot!','puzzle','https://kahoot.it/','Join a quiz with a game code.','Quiz'],
  ['blooket','Blooket','puzzle','https://www.blooket.com/','Quiz games with a game code.','Quiz'],
  ['sketchful','Sketchful.io','puzzle','https://sketchful.io/','Draw and guess with others.','Party'],
  ['pointerpointer','Pointer Pointer','puzzle','https://pointerpointer.com/','Move your mouse and find a picture pointing at it.','Fun'],
  /* .io and online multiplayer */
  ['diep','Diep.io','online','https://diep.io/','Upgrade your tank and take on the arena.','Multiplayer'],
  ['arras','Arras.io','online','https://arras.io/','Team tank battles.','Multiplayer'],
  ['zombs','ZombsRoyale.io','online','https://zombsroyale.io/','A 2D battle royale.','Shooter'],
  ['zombsio','Zombs.io','online','https://zombs.io/','Build a base and survive the waves.','Survival'],
  ['mope','Mope.io','online','https://mope.io/','Eat, grow and evolve through the food chain.','Multiplayer'],
  ['deeeep','Deeeep.io','online','https://deeeep.io/','Evolve underwater creatures.','Multiplayer'],
  ['paperio','Paper.io 2','online','https://paper-io.com/','Claim territory without being cut off.','Multiplayer'],
  ['holeio','Hole.io','online','https://hole-io.com/','Swallow the city with a moving hole.','Multiplayer'],
  ['wormate','Wormate.io','online','https://wormate.io/','A colorful worm game.','Multiplayer'],
  ['smashkarts','Smash Karts','online','https://smashkarts.io/','Kart racing with power-ups.','Racing'],
  ['starve','Starve.io','online','https://starve.io/','Survive, craft and fight.','Survival'],
  ['evowars','EvoWars.io','online','https://evowars.io/','Level up your sword and fight.','Multiplayer'],
  ['moomoo','MooMoo.io','online','https://moomoo.io/','Build, farm and fight in an open world.','Survival'],
  ['taming','Taming.io','online','https://taming.io/','Survive and tame animals.','Survival'],
  ['bonk','Bonk.io','online','https://bonk.io/','Physics-based multiplayer.','Multiplayer'],
  ['narrow','Narrow.One','online','https://narrow.one/','Medieval archery team battles.','Shooter'],
  ['kirka','Kirka.io','online','https://kirka.io/','Fast pixel first-person shooter.','Shooter'],
  ['gats','Gats.io','online','https://gats.io/','Top-down shooter.','Shooter'],
  ['lordz','Lordz.io','online','https://lordz.io/','Grow an army and conquer.','Strategy'],
  ['pokemonshowdown','Pokemon Showdown','online','https://play.pokemonshowdown.com/','Battle simulator with friends or strangers.','Strategy'],
  ['freeciv','Freeciv Web','online','https://play.freeciv.org/','Build a civilization in the browser.','Strategy'],
  ['jstris','Jstris','online','https://jstris.jezevec10.com/','Multiplayer block stacking.','Multiplayer'],
  ['freerider','Free Rider HD','online','https://www.freeriderhd.com/','Draw tracks and ride them.','Physics'],
  ['skribblclone','Drawaria','online','https://drawaria.online/','Drawing and guessing rooms.','Party'],
  ['tankionline','Tanki Online','online','https://tankionline.com/','Tank battles in 3D.','Shooter'],
  ['warbrokers','War Brokers','online','https://warbrokers.io/','A 3D first-person shooter.','Shooter'],
  ['bruh','Bruh.io','online','https://bruh.io/','A fast shooter.','Shooter'],
  ['voxiom','Voxiom.io','online','https://voxiom.io/','A block-style shooter.','Shooter'],
  ['stabfish','Stabfish.io','online','https://stabfish.io/','Sword fights underwater.','Multiplayer'],
  /* open-source and classic */
  ['xtype','X-Type','arcade','https://phoboslab.org/xtype/','A side-scrolling space shooter in HTML5.','Shooter'],
  ['cuttherope','Cut the Rope','arcade','https://www.cuttherope.net/','Feed the candy to Om Nom.','Puzzle'],
  ['pacman','Pac-Man','arcade','https://freepacman.org/','The arcade classic.','Arcade'],
  ['snake','Snake','arcade','https://playsnake.org/','The classic snake game.','Arcade'],
  ['pong','Pong','arcade','https://www.ponggame.org/','Two-paddle tennis, the original.','Arcade'],
  ['breakout','Breakout','arcade','https://breakout.enchantedlearning.com/','Bounce the ball and break the bricks.','Arcade'],
  ['flappy','Flappy Bird','arcade','https://flappybird.io/','Fly through the pipes.','Arcade'],
  ['dino','Chrome Dino','arcade','https://chromedino.com/','Jump the cacti.','Arcade'],
  ['asteroids','Asteroids','arcade','https://www.echalk.co.uk/amusements/Games/asteroidsClassic/asteroids.html','Blast rocks in space.','Arcade'],
  ['spaceinvaders','Space Invaders','arcade','https://www.free80sarcade.com/spaceinvaders.php','Stop the alien rows.','Arcade'],
  ['dosgames','DOS Zone','pc','https://dos.zone/','Old DOS games that run in the browser.','Retro'],
  ['archivearcade','Internet Arcade','arcade','https://archive.org/details/internetarcade','Thousands of classic arcade machines in the browser.','Retro'],
  ['archivedos','Internet Archive: DOS games','pc','https://archive.org/details/softwarelibrary_msdos_games','Play MS-DOS games in the browser.','Retro'],
  ['archivecons','Internet Archive: Console Living Room','pc','https://archive.org/details/consolelivingroom','Old console games in the browser.','Retro'],
  ['sandspiel','Sandspiel','arcade','https://sandspiel.club/','A falling-sand toy.','Sandbox'],
  ['powdertoy','Powder Game','arcade','https://dan-ball.jp/en/javagame/dust/','Draw with sand, water and fire.','Sandbox'],
  ['agarclone','Gota.io','arcade','https://gota.io/web/','A cell-eating game.','Arcade'],
  ['tetris-official','Tetris (official)','arcade','https://tetris.com/play-tetris','The official free web Tetris.','Puzzle'],
  ['scratch','Scratch: Games','arcade','https://scratch.mit.edu/explore/projects/games/','Games made by people learning to code.','Community'],
  ['gdevelop','GDevelop Games','arcade','https://gd.games/','Games made with GDevelop, playable in the browser.','Community'],
  ['construct','Construct Arcade','arcade','https://www.construct.net/en/free-online-games','Games made with Construct, playable in the browser.','Community'],
  ['playcanvas','PlayCanvas Games','arcade','https://playcanvas.com/explore','3D WebGL games and demos.','Community'],
  /* PC games that run in the browser */
  ['silentspace','Silent Space Marine (Doom)','pc','https://silentspacemarine.com/','A Doom-engine shooter that runs in the browser.','Shooter'],
  ['jsdos','js-dos','pc','https://js-dos.com/','DOS games running in the browser through an emulator.','Retro'],
  ['playclassic','PlayClassic','pc','https://playclassic.games/','Classic DOS and PC games in the browser.','Retro'],
  ['retrogames','RetroGames.cc','pc','https://www.retrogames.cc/','Old console, arcade and PC games in the browser.','Retro'],
  ['emulatorgames','Emulator Games Online','pc','https://www.emulatorgames.net/','Browser-based retro console emulators.','Retro'],
  ['archivewin3x','Internet Archive: Windows 3.x games','pc','https://archive.org/details/softwarelibrary_win3x_games','Old Windows games that run in the browser.','Retro'],
  ['archiveapple','Internet Archive: Apple II games','pc','https://archive.org/details/softwarelibrary_apple_games','Classic Apple II games in the browser.','Retro'],
  ['gfnlist','GeForce NOW: PC game library','pc','https://www.nvidia.com/en-us/geforce-now/games/','Browse the PC games you can stream with GeForce NOW.','Cloud PC'],
  /* game sites */
  ['y8','Y8','portal','https://www.y8.com/','Thousands of browser games.','Portal'],
  ['kongregate','Kongregate','portal','https://www.kongregate.com/','Browser games and community.','Portal'],
  ['armor','Armor Games','portal','https://armorgames.com/','Flash-era favorites and new browser games.','Portal'],
  ['miniclip','Miniclip','portal','https://www.miniclip.com/games/en/','Casual and multiplayer games.','Portal'],
  ['coolmath','Coolmath Games','portal','https://www.coolmathgames.com/','Puzzle and logic games.','Portal'],
  ['silver','Silvergames','portal','https://www.silvergames.com/en','Free games in many genres.','Portal'],
  ['gamepix','GamePix','portal','https://www.gamepix.com/','Free HTML5 games.','Portal'],
  ['kbh','KBH Games','portal','https://www.kbhgames.com/','Free browser games.','Portal'],
  ['addicting','Addicting Games','portal','https://www.addictinggames.com/','Casual games.','Portal'],
  ['gamedistribution','GameDistribution','portal','https://gamedistribution.com/games/','HTML5 games from many studios.','Portal'],
  ['gamejolt','Game Jolt','portal','https://gamejolt.com/games/best?type=html','Indie browser games.','Portal'],
  ['gamemonetize','GameMonetize','portal','https://gamemonetize.com/games','HTML5 games from many studios.','Portal'],
  ['gameflare','GameFlare','portal','https://www.gameflare.com/','Online games by genre.','Portal'],
  ['arkadium','Arkadium','portal','https://www.arkadium.com/free-online-games/','Puzzle and card games.','Portal'],
  ['pogo','Pogo','portal','https://www.pogo.com/','Casual card, word and puzzle games.','Portal'],
  ['gamesgames','Games Games','portal','https://www.games.co.uk/','A large catalogue of free games.','Portal'],
  ['gamaverse','Gamaverse','portal','https://www.gamaverse.com/','Free browser games.','Portal'],
  ['jayisgames','Jay Is Games','portal','https://jayisgames.com/','Reviews and links to casual and puzzle games.','Portal'],
  ['crazyio','CrazyGames: .io Games','portal','https://www.crazygames.com/t/io','Multiplayer .io games.','Portal'],
  ['crazyrace','CrazyGames: Racing','portal','https://www.crazygames.com/t/racing','Car and bike racing.','Portal'],
  ['crazypuzzle','CrazyGames: Puzzle','portal','https://www.crazygames.com/t/puzzle','Puzzle games.','Portal'],
  ['crazyshoot','CrazyGames: Shooting','portal','https://www.crazygames.com/t/shooting','Shooting games.','Portal'],
  ['pokiracing','Poki: Racing','portal','https://poki.com/en/racing','Racing games.','Portal'],
  ['pokiio','Poki: .io Games','portal','https://poki.com/en/io','Multiplayer .io games.','Portal'],
  ['pokipuzzle','Poki: Puzzle','portal','https://poki.com/en/puzzle','Puzzle games.','Portal'],
  ['pokisports','Poki: Sports','portal','https://poki.com/en/sports','Sports games.','Portal'],
  ['itchrpg','itch.io: RPGs','portal','https://itch.io/games/html5/genre-rpg','Browser RPGs.','Indie'],
  ['itchpuzzle','itch.io: Puzzle','portal','https://itch.io/games/html5/genre-puzzle','Browser puzzle games.','Indie'],
  ['itchplatform','itch.io: Platformers','portal','https://itch.io/games/html5/genre-platformer','Browser platformers.','Indie'],
  ['itchhorror','itch.io: Horror','portal','https://itch.io/games/html5/genre-horror','Browser horror games.','Indie'],
  ['itchjam','itch.io: Game jams','portal','https://itch.io/jams','Entries from game jams, many playable in the browser.','Indie'],
  ['ngpop','Newgrounds: Top Rated','portal','https://www.newgrounds.com/games/browse/interval/year/sort/rating','The best-rated games of the year.','Portal']
].map(([id, name, cat, url, desc, tag]) => G(id, name, cat, url, desc, undefined, tag));
LIST.push(...MORE);
const CATS = [
  ['home', 'Home', '#007aff', '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z"/>'],
  ['fav', 'Favorites', '#ff9f0a', '<path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"/>'],
  ['recent', 'Recent', '#5e5ce6', '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>'],
  ['cloud', 'Cloud Play', '#32ade6', '<path d="M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 9.5a4.2 4.2 0 0 1 .5 8.5z"/>'],
  ['feed', 'Browser Games', '#34c759', '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'],
  ['arcade', 'Open Source', '#ff375f', '<rect x="3" y="8" width="18" height="9" rx="4.5"/><path d="M8 10.5v4M6 12.5h4"/>'],
  ['online', 'Online', '#ff6482', '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.3 2.5 13.7 0 16M12 4c-2.5 2.3-2.5 13.7 0 16"/>'],
  ['portal', 'Game Sites', '#bf5af2', '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 9h16"/>'],
  ['pc', 'PC Games', '#5e5ce6', '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>'],
  ['puzzle', 'Puzzle & Word', '#ff9f0a', '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 10h16M10 4v16"/>'],
  ['mine', 'My Games', '#8e8e93', '<path d="M12 5v14M5 12h14"/>']
];
const ALLOW = 'autoplay; fullscreen; gamepad; microphone; camera; clipboard-read; clipboard-write; screen-wake-lock; encrypted-media; picture-in-picture; display-capture; accelerometer; gyroscope; keyboard-map; web-share; speaker-selection';
const KEY = 'macweb_games', CKEY = 'macweb_games_custom';
const jget = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d } catch (e) { return d } };
const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } };
const S = Object.assign({ fav: [], recent: [] }, jget(KEY, {}));
const save = () => jset(KEY, S);
const mine = () => jget(CKEY, []).map(g => Object.assign({ cat: 'mine', hue: 210, tag: 'Added by you' }, g));
const FK = 'macweb_games_feed3'; /* v2: the libraries now hold hundreds of games */
let FEED = (jget(FK, {}).l) || [];
const PK = 'macweb_games_posters';
let PO = jget(PK, {});
const withArt = x => (PO[x.id] && !x.thumb) ? Object.assign({}, x, { thumb: PO[x.id] }) : x;
const allRaw = () => LIST.map(withArt).concat(FEED, mine().map(withArt));
const all = () => allRaw().filter(x => !hidden(x));
const HK = 'macweb_games_health', H = {}; // id -> true (loads) / false (blocked, empty or unreachable through the proxy)
const HS = jget(HK, {}); Object.keys(HS).forEach(k => { const [ok, t] = HS[k] || []; if (Date.now() - t < (ok ? 864e5 : 216e5)) H[k] = !!ok; else delete HS[k] });
const hsave = () => jset(HK, HS), hset = (id, ok) => { H[id] = ok; HS[id] = [ok ? 1 : 0, Date.now()] };
const hideBad = () => S.hideBad !== false;
const hidden = x => hideBad() && H[x.id] === false && x.cat !== 'cloud' && x.cat !== 'mine';
/* A game "loads" if the relay gets its page back with a normal status and real content. Block pages (Cloudflare, "access denied",
   captchas) and empty pages count as failures, since those are what show up as a blank or black frame. */
const BLOCK = /just a moment|cf-chl|attention required|access denied|enable javascript and cookies|checking your browser|captcha-delivery|pardon our interruption|request blocked|error 1020|are you a robot|unusual traffic/i;
async function probe(x) {
  try {
    const r = await pfetch(x.url, { method: 'GET', signal: AbortSignal.timeout(15000) });
    let ok = r.status > 0 && r.status < 400, ct = ''; try { ct = (r.headers.get('content-type') || '').toLowerCase() } catch (e) { }
    if (ok && /html/.test(ct) && r.body && r.body.getReader) {
      let txt = ''; try { const rd = r.body.getReader(), dec = new TextDecoder(); let n = 0; while (n < 12000) { const { done, value } = await rd.read(); if (done) break; n += value.length; txt += dec.decode(value, { stream: true }) } rd.cancel() } catch (e) { }
      if (txt.trim().length < 150 || BLOCK.test(txt)) ok = false;
    } else { try { r.body && r.body.cancel() } catch (e) { } }
    return ok;
  } catch (e) { return false }
}
let shown = 120, cat = 'home', q = '', cur = null, W = null, genre = '', heroT = 0, loading = false, feedErr = false;

if (!document.getElementById('gmCss')) {
  const s = document.createElement('style'); s.id = 'gmCss';
  s.textContent = `
.gm{--g-bg:#15171e;--g-side:#111319;--g-card:#1d2029;--g-line:#ffffff14;--g-mut:#9aa1b4;display:flex;height:100%;min-height:0;background:var(--g-bg);container-type:inline-size;color:var(--fg)}
.gm-rail{width:208px;flex:none;padding:16px 10px 12px;display:flex;flex-direction:column;gap:1px;overflow:auto;border-right:1px solid var(--g-line);background:var(--g-side)}
.gm-brand{padding:0 10px 12px;font-size:17px;font-weight:700;letter-spacing:-.01em}
.gm-rail input[type=search]{width:100%;margin:0 0 12px;padding:8px 12px;font-size:13px;border-radius:10px;background:#ffffff0d;border:1px solid transparent}
.gm-rail input[type=search]:focus{border-color:var(--accent);outline:0;background:#ffffff12}
.gm-rail .gm-cat{display:flex;align-items:center;gap:11px;width:100%;margin:0;padding:7px 10px;border:0;border-radius:9px;background:none;box-shadow:none;text-align:left;font-size:13.5px;color:var(--g-mut)}
.gm-rail .gm-cat:hover{background:#ffffff0c;color:var(--fg)}
.gm-rail .gm-cat.on{background:#ffffff14;color:#fff;font-weight:600}
.gm-rail .gm-cat.on .gm-chip{color:var(--accent)}
.gm-rail .gm-cat[data-c=fav],.gm-rail .gm-cat[data-c=cloud]{margin-top:12px}
.gm-chip{width:18px;height:18px;flex:none;display:grid;place-items:center;background:none!important}
.gm-chip svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.gm-foot{margin-top:auto;display:grid;gap:1px;padding-top:14px;border-top:1px solid var(--g-line)}
.gm-foot button{background:none;border:0;box-shadow:none;text-align:left;font-size:12px;padding:6px 10px;border-radius:8px;color:var(--g-mut)}
.gm-foot button:hover{background:#ffffff0c;color:var(--fg)}
.gm-act,.gm-bar button{font-size:13px;padding:6px 12px}
.gm-main{flex:1;min-width:0;overflow:auto;padding:26px 32px 36px}
.gm-main h1{display:flex;align-items:baseline;gap:12px;margin:0 0 18px;font-size:26px;font-weight:700;letter-spacing:-.015em}
.gm-main h1 small{font-size:13px;font-weight:500;color:var(--g-mut);letter-spacing:0}
.gm-sec{margin:30px 0 4px;font-size:18px;font-weight:650;letter-spacing:-.01em;color:var(--fg)}
.gm-hero+.gm-sec{margin-top:26px}
.gm-note{margin:0 0 18px;padding:11px 14px;border-radius:10px;border:0;border-left:3px solid var(--accent);background:#ffffff08;font-size:13px;line-height:1.55;color:var(--g-mut)}
.gm-note b{color:var(--fg)}
.gm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:18px}
.gm-card{position:relative;cursor:pointer}
.gm-card:focus-visible,.gm-rail button:focus-visible,.gm-bar button:focus-visible,.gm-star:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:12px}
.gm-card.gm-p{display:block;padding:0;border:0;background:none;transition:transform .18s ease-out}
.gm-card.gm-p:hover{transform:perspective(700px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--s,1.04));will-change:transform}
.gm-pi{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;box-shadow:0 8px 22px #0007,inset 0 0 0 1px #ffffff22;display:grid;place-items:center}
.gm-pi img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.gm-ini{font-size:38px;font-weight:700;color:#ffffffd8;text-shadow:0 2px 10px #0006}
.gm-pi::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--mx,50%) var(--my,0%),#ffffff40,transparent 55%),linear-gradient(to top,#000c 0,#0000 52%);opacity:.9;pointer-events:none}
.gm-cap{position:absolute;left:0;right:0;bottom:0;padding:10px 11px;z-index:2;display:grid;gap:1px;text-align:left}
.gm-cap b{font-size:13px;font-weight:600;line-height:1.2;color:#fff;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal;text-overflow:clip}
.gm-cap small{font-size:11px;color:#ffffffb8;display:flex;align-items:center;gap:5px;overflow:hidden;white-space:nowrap}
.gm-dot{width:7px;height:7px;border-radius:50%;display:inline-block;flex:none}
.gm-star,.gm-del{position:absolute;top:7px;z-index:3;width:26px;height:26px;padding:0;border:0;border-radius:50%;background:#0007;color:#fff;font-size:14px;line-height:1;box-shadow:none;opacity:0;transition:opacity .12s}
.gm-star{right:7px}.gm-del{right:37px}
.gm-card:hover .gm-star,.gm-card:hover .gm-del,.gm-star:focus-visible,.gm-star.on{opacity:1}
.gm-star.on{color:#ffd60a}
.gm-empty{padding:48px 10px;text-align:center;color:var(--g-mut);font-size:14px}
.gm-form{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}.gm-form input{flex:1;min-width:150px}
.gm-shelf{position:relative}
.gm-row{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x proximity;padding:12px 4px 8px;scrollbar-width:none}
.gm-row::-webkit-scrollbar{display:none}
.gm-row .gm-card{flex:none;width:152px;scroll-snap-align:start}
.gm-ar{position:absolute;top:34%;z-index:5;width:34px;height:34px;padding:0;border-radius:50%;border:1px solid var(--g-line);background:#0b0d12e6;color:#fff;font-size:20px;line-height:1;opacity:0;transition:opacity .15s}
.gm-shelf:hover .gm-ar{opacity:1}.gm-ar.l{left:-10px}.gm-ar.r{right:-10px}
.gm-hero{position:relative;border-radius:18px;overflow:hidden;margin-bottom:4px;box-shadow:inset 0 0 0 1px #ffffff14}
.gm-track{display:flex;transition:transform .6s cubic-bezier(.4,0,.2,1)}
.gm-sl{position:relative;flex:0 0 100%;min-height:230px;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:30px 40px 38px;overflow:hidden}
.gm-bg{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(36px) brightness(.4) saturate(1.2)}
.gm-sc{position:relative;z-index:2;max-width:440px;display:grid;gap:9px;justify-items:start}
.gm-sc small{font-size:12px;font-weight:600;color:#ffffffa8;letter-spacing:.02em}
.gm-sc h2{margin:0;font-size:30px;line-height:1.1;font-weight:750;letter-spacing:-.02em;color:#fff}
.gm-sc p{margin:0;font-size:13.5px;line-height:1.5;color:#ffffffbf;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.gm-playbtn{border:0;background:#fff;color:#12141b;font-weight:650;font-size:14px;padding:9px 24px;border-radius:999px;margin-top:4px;box-shadow:none}
.gm-playbtn:hover{background:#e9ebf2}
.gm-hp{position:relative;z-index:2;width:150px;flex:none}
.gm-hp .gm-pi{box-shadow:0 14px 34px #0009,inset 0 0 0 1px #ffffff2a}
.gm-hp .gm-card.gm-p:hover{--s:1}
.gm-dots{position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:center;gap:6px;z-index:4}
.gm-dots button{width:6px;height:6px;padding:0;border:0;border-radius:50%;background:#ffffff55;box-shadow:none;transition:width .25s,background .25s}
.gm-dots button.on{width:20px;border-radius:3px;background:#fff}
.gm-pills{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 20px}
.gm-pill{padding:5px 13px;border-radius:999px;font-size:12.5px;background:#ffffff0d;border:1px solid transparent;color:var(--g-mut);box-shadow:none}
.gm-pill:hover{background:#ffffff18;color:var(--fg)}
.gm-pill.on{background:#fff;color:#12141b;font-weight:600}
.gm-bar{display:flex;gap:4px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--g-line);flex:none;background:var(--g-side)}
.gm-bar button{background:none;border:0;box-shadow:none;color:var(--g-mut);border-radius:8px;padding:6px 10px}
.gm-bar button:hover{background:#ffffff14;color:#fff}
.gm-bar .t{flex:1;min-width:0;font-weight:600;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 6px}
.gm-frame{flex:1;min-height:0;position:relative;background:#15171e}
.gm-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#15171e}
.gm-ov{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;background:#15171e;color:#e8eaf2;font-size:14px;line-height:1.5}
.gm-ov[hidden]{display:none}
.gm-ov .gm-sp{width:30px;height:30px;border-radius:50%;border:3px solid #ffffff1f;border-top-color:#fff;animation:gmspin .9s linear infinite}
.gm-ov.bad .gm-sp{display:none}
.gm-ov p{margin:0;max-width:460px;color:#b6bccd}
.gm-ov .gm-ob{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
@keyframes gmspin{to{transform:rotate(360deg)}}
@container (max-width:640px){
 .gm{flex-direction:column}
 .gm-rail{width:auto;flex-direction:row;align-items:center;gap:4px;padding:10px 12px;overflow-x:auto;overflow-y:hidden;border-right:0;border-bottom:1px solid var(--g-line)}
 .gm-brand,.gm-foot{display:none}
 .gm-rail input[type=search]{width:150px;flex:none;margin:0 6px 0 0}
 .gm-rail .gm-cat{width:auto;flex:none;white-space:nowrap;padding:6px 11px}
 .gm-rail .gm-cat[data-c=fav],.gm-rail .gm-cat[data-c=cloud]{margin-top:0}
 .gm-main{padding:18px 16px 28px}
 .gm-sl{padding:22px 20px 34px;min-height:200px}.gm-hp{display:none}
 .gm-grid{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:14px}
 .gm-row .gm-card{width:132px}
}
`;
  document.head.append(s);
}

const esc = s => escapeHTML(s);
const initials = n => n.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase() || '?';
const root = () => W && W.querySelector('#gmRoot');

const hue = id => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) % 360; return h };
const thumb = x => x.thumb ? (typeof pimg === 'function' ? pimg(x.thumb) : x.thumb) : '';
function poster(x) {
  const f = S.fav.includes(x.id), h = x.hue != null ? x.hue : hue(x.id);
  return `<div class="gm-card gm-p" role="button" tabindex="0" data-id="${esc(x.id)}" aria-label="Play ${esc(x.name)}">
    <div class="gm-pi" style="background:linear-gradient(160deg,hsl(${h} 75% 55%),hsl(${(h + 40) % 360} 70% 28%))"><span class="gm-ini">${esc(initials(x.name))}</span>${x.thumb ? `<img loading="lazy" alt="" referrerpolicy="no-referrer" src="${esc(thumb(x))}" onerror="this.remove()">` : ''}</div>
    <div class="gm-cap"><b>${esc(x.name)}</b><small>${x.id in H ? `<span class="gm-dot" title="${H[x.id] ? 'Reachable through the proxy' : 'Did not respond'}" style="background:${H[x.id] ? '#32d74b' : '#ff453a'}"></span>` : ''}${esc(x.tag || x.src || '')}</small></div>
    ${x.cat === 'mine' ? '<button class="gm-del" aria-label="Remove game">✕</button>' : ''}<button class="gm-star${f ? ' on' : ''}" aria-label="${f ? 'Remove from' : 'Add to'} favorites">${f ? '★' : '☆'}</button></div>`;
}
function shelf(title, list) {
  if (!list.length) return '';
  return `<div class="gm-sec">${title}</div><div class="gm-shelf"><button class="gm-ar l" data-d="-1" aria-label="Scroll left">‹</button><div class="gm-row">${list.map(poster).join('')}</div><button class="gm-ar r" data-d="1" aria-label="Scroll right">›</button></div>`;
}
const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function hero() {
  const withArt = FEED.filter(x => x.thumb && x.cat === 'feed'), pool = withArt.length >= 3 ? withArt : all().filter(x => x.cat === 'cloud' || x.cat === 'arcade');
  const d = Math.floor(Date.now() / 864e5) % pool.length, items = pool.slice(d).concat(pool.slice(0, d)).slice(0, 5), n = items.length;
  return `<div class="gm-hero" id="gmHero" data-n="${n}" data-i="0"><div class="gm-track" id="gmTrack" style="width:${n * 100}%">${items.map(x => {
    const h = x.hue != null ? x.hue : hue(x.id);
    return `<div class="gm-sl" style="flex:0 0 ${100 / n}%;background:linear-gradient(120deg,hsl(${h} 60% 30%),hsl(${(h + 50) % 360} 55% 16%))"><div class="gm-bg" style="${x.thumb ? `background-image:url('${esc(thumb(x))}')` : ''}"></div>
      <div class="gm-sc"><small>${esc(x.src || x.tag || 'Featured')}${x.tag && x.src ? ' · ' + esc(x.tag) : ''}</small><h2>${esc(x.name)}</h2><p>${esc(x.desc || '')}</p><button class="gm-playbtn" data-play="${esc(x.id)}">Play</button></div>
      <div class="gm-hp"><div class="gm-card gm-p" data-id="${esc(x.id)}" style="cursor:pointer"><div class="gm-pi" style="background:linear-gradient(160deg,hsl(${h} 75% 55%),hsl(${(h + 40) % 360} 70% 28%))"><span class="gm-ini">${esc(initials(x.name))}</span>${x.thumb ? `<img alt="" referrerpolicy="no-referrer" src="${esc(thumb(x))}" onerror="this.remove()">` : ''}</div></div></div></div>`;
  }).join('')}</div><div class="gm-dots">${items.map((_, i) => `<button data-dot="${i}" class="${i ? '' : 'on'}" aria-label="Show featured game ${i + 1}"></button>`).join('')}</div></div>`;
}
function heroGo(i) {
  const h = root() && root().querySelector('#gmHero'); if (!h) return;
  const n = +h.dataset.n; i = (i + n) % n; h.dataset.i = i;
  h.querySelector('#gmTrack').style.transform = `translateX(-${i * 100 / n}%)`;
  h.querySelectorAll('[data-dot]').forEach(b => b.classList.toggle('on', +b.dataset.dot === i));
}
function startHero() {
  clearInterval(heroT);
  if (calm()) return;
  heroT = setInterval(() => { const h = root() && root().querySelector('#gmHero'); if (!h) return clearInterval(heroT); if (!h.matches(':hover')) heroGo(+h.dataset.i + 1) }, 6000);
}
const genres = () => { const c = {}; FEED.filter(x => x.cat === 'feed').forEach(x => { if (x.genre) c[x.genre] = (c[x.genre] || 0) + 1 }); return Object.keys(c).sort((a, b) => c[b] - c[a])  .slice(0, 12) };
function filtered() {
  let l = all().filter(x => cat === 'all' || (cat === 'fav' ? S.fav.includes(x.id) : cat === 'recent' ? S.recent.includes(x.id) : x.cat === cat));
  if (q) l = all().filter(x => (x.name + ' ' + (x.desc || '') + ' ' + (x.tag || '') + ' ' + (x.src || '')).toLowerCase().includes(q));
  if (cat === 'feed' && genre && !q) l = l.filter(x => x.genre === genre);
  if (cat === 'recent' && !q) l.sort((a, b) => S.recent.indexOf(a.id) - S.recent.indexOf(b.id));
  return l;
}
function body() {
  const m = root() && root().querySelector('#gmBody'); if (!m) return;
  clearInterval(heroT);
  const nt = root().querySelector('#gmNote');
  nt.innerHTML = loading && cat !== 'cloud' ? '<div class="gm-note">Loading game libraries from GameMonetize, itch.io, Poki, CrazyGames and the Internet Archive… games appear as each one answers.</div>'
    : feedErr && !FEED.length && (cat === 'home' || cat === 'feed') ? '<div class="gm-note"><b>Could not load the online libraries.</b> They load through the proxy relay (run <code>node server.mjs</code> or use a Node host). The built-in games still work. <button class="gm-act" id="gmRetry">Try again</button></div>'
    : cat === 'cloud' ? '<div class="gm-note"><b>How cloud play works.</b> Cloud services open inside this window through the proxy, so sign-in and menus travel through the relay. The live video connects straight to the service, so the network must allow it, and each service needs its own account.</div>' : '';
  if (!q && cat === 'home') {
    const rec = S.recent.map(id => allRaw().find(x => x.id === id)).filter(Boolean);
    m.innerHTML = hero() + shelf('Continue Playing', rec) + shelf('Cloud Play', all().filter(x => x.cat === 'cloud')) + shelf('Trending Browser Games', FEED.filter(x => x.cat === 'feed').slice(0, 30)) + shelf('PC Games', all().filter(x => x.cat === 'pc').slice(0, 40))
      + genres().slice(0, 8).map(g => shelf(g, FEED.filter(x => x.cat === 'feed' && x.genre === g).slice(0, 18))).join('')
      + shelf('Open Source and Classics', all().filter(x => x.cat === 'arcade')) + shelf('Play Online', all().filter(x => x.cat === 'online')) + shelf('Game Sites', all().filter(x => x.cat === 'portal'));
    startHero(); autoProbe(); return;
  }
  const l = filtered(), lab = q ? 'Search' : CATS.find(c => c[0] === cat)[1];
  m.innerHTML = `<h1>${lab}<small>${l.length.toLocaleString()} ${l.length === 1 ? 'game' : 'games'}</small></h1>${cat === 'mine' && !q ? '<div class="gm-form"><input id="gmName" placeholder="Game name" aria-label="Game name"><input id="gmUrl" placeholder="https://…" aria-label="Game address"><button class="gm-act" id="gmAdd">Add</button></div>' : ''}${cat === 'feed' && !q && FEED.length ? `<div class="gm-pills"><button class="gm-pill${genre ? '' : ' on'}" data-g="">All</button>${genres().map(g => `<button class="gm-pill${g === genre ? ' on' : ''}" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div>` : ''}
    ${l.length ? `<div class="gm-grid">${l.slice(0, shown).map(poster).join('')}</div>${l.length > shown ? `<div style="text-align:center;margin:18px"><button class="gm-act" id="gmMore">Show more (${l.length - shown} left)</button></div>` : ''}` : `<div class="gm-empty">${cat === 'fav' ? 'Tap the star on a game to keep it here.' : cat === 'recent' ? 'Games you play show up here.' : cat === 'mine' ? 'Add a game with a name and a web address above.' : loading ? 'Loading…' : 'No games match.'}</div>`}`;
  const a = m.querySelector('#gmAdd'); if (a) a.onclick = addMine;
  autoProbe();
}
function library() {
  cur = null; clearInterval(heroT);
  const r = root(); if (!r) return;
  r.innerHTML = `<div class="gm"><nav class="gm-rail" aria-label="Game categories"><div class="gm-brand">Games</div><input type="search" id="gmQ" placeholder="Search" aria-label="Search games" value="${esc(q)}">${CATS.map(c => `<button class="gm-cat${c[0] === cat ? ' on' : ''}" data-c="${c[0]}"><span class="gm-chip"><svg viewBox="0 0 24 24">${c[3]}</svg></span>${c[1]}</button>`).join('')}
  <div class="gm-foot"><button id="gmRef" title="Reload the game libraries from the sites">Refresh libraries</button><button id="gmBad" title="Games are tested through the proxy as they appear. Hide the ones that do not load.">${hideBad() ? 'Showing playable only' : 'Showing all games'}</button><button id="gmChk" title="Test every built-in game address through the proxy">Check links</button><button id="gmHide" title="Remove Games from the dock until you unlock it again in Settings > Dev">Hide this app</button></div></nav>
  <div class="gm-main" id="gmMain"><div id="gmNote"></div><div id="gmBody"></div></div></div>`;
  r.querySelector('.gm-rail').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; genre = ''; q = ''; shown = 120; library() } };
  r.querySelector('#gmQ').oninput = e => { q = e.target.value.trim().toLowerCase(); shown = 120; body() };
  r.querySelector('#gmChk').onclick = check;
  r.querySelector('#gmBad').onclick = e => { S.hideBad = !hideBad(); save(); e.target.textContent = hideBad() ? 'Showing playable only' : 'Showing all games'; body() };
  r.querySelector('#gmRef').onclick = () => { PO = {}; jset(PK, PO); loadFeeds(true); loadPosters() };
  r.querySelector('#gmHide').onclick = () => { setOn(false); toast('Games hidden. Unlock it again in Settings > Dev') };
  wireMain(r.querySelector('#gmMain'));
  body();
}
function wireMain(m) {
  m.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('#gmRetry')) return loadFeeds(true);
    if (t.closest('#gmMore')) { shown += 120; return body() }
    const ar = t.closest('.gm-ar'); if (ar) { const row = ar.parentElement.querySelector('.gm-row'); row.scrollBy({ left: +ar.dataset.d * row.clientWidth * .85, behavior: 'smooth' }); return }
    const pl = t.closest('.gm-pill'); if (pl) { genre = pl.dataset.g; shown = 120; body(); return }
    const dt = t.closest('[data-dot]'); if (dt) { heroGo(+dt.dataset.dot); startHero(); return }
    const pb = t.closest('[data-play]'); if (pb) return play(pb.dataset.play);
    const c = t.closest('.gm-card'); if (!c) return;
    if (t.closest('.gm-star')) return star(c.dataset.id);
    if (t.closest('.gm-del')) return delMine(c.dataset.id);
    play(c.dataset.id);
  });
  m.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('gm-card')) { e.preventDefault(); play(e.target.dataset.id) } });
  /* posters tilt toward the pointer */
  m.addEventListener('pointermove', e => {
    if (calm() || e.pointerType === 'touch') return;
    const c = e.target.closest('.gm-p');
    if (c) { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty('--ry', ((x - .5) * 16) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 16) + 'deg'); c.style.setProperty('--mx', (x * 100) + '%'); c.style.setProperty('--my', (y * 100) + '%') }
  });
  m.addEventListener('pointerout', e => { const c = e.target.closest('.gm-p'); if (c && !c.contains(e.relatedTarget)) { ['--rx', '--ry', '--mx', '--my'].forEach(k => c.style.removeProperty(k)) } });
}

/* ---------- posters: each built-in game's own preview image (og:image), found through the relay and remembered ---------- */
async function loadPosters() {
  await SJ.ready;
  const todo = LIST.concat(mine()).filter(x => !(x.id in PO)); let i = 0, got = 0;
  const one = async () => {
    while (i < todo.length) {
      const x = todo[i++];
      try {
        const r = await pfetch(x.url, { signal: AbortSignal.timeout(12000) }); if (!r.ok) continue;
        const d = new DOMParser().parseFromString((await r.text()).slice(0, 300000), 'text/html');
        const m = d.querySelector('meta[property="og:image"],meta[property="og:image:url"],meta[name="twitter:image"]');
        const u = m && m.getAttribute('content'); PO[x.id] = u ? new URL(u, x.url).href : ''; if (u) got++;
      } catch (e) { }
    }
  };
  await Promise.all([one(), one(), one()]);
  jset(PK, PO);
  if (got && !cur && W && W.isConnected) library();
}

/* ---------- game site libraries (loaded through the relay, cached 6 hours) ---------- */
const clean = t => String(t || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim().slice(0, 150);
const settle = async (n, fn) => { const r = await Promise.allSettled(Array.from({ length: n }, (_, i) => fn(i + 1))); const ok = r.filter(x => x.status === 'fulfilled').flatMap(x => x.value); if (!ok.length) throw (r[0] && r[0].reason) || new Error('no pages'); return ok };
/* run fn over items a few at a time; a failure on one item is skipped */
async function pool(items, n, fn) { const out = []; let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const x = items[i++]; try { out.push(...await fn(x)) } catch (e) { } } })); return out }
const titleCase = slug => slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).replace(/\bIo\b/g, '.io').trim();
async function gmFeed() {
  /* up to 30 pages of 50 (about 1,500 games), four pages at a time; a page that fails is skipped */
  const out = [], seen = new Set();
  const part = await pool(Array.from({ length: 30 }, (_, i) => i + 1), 4, async page => {
    const r = await pfetch('https://gamemonetize.com/feed.php?format=0&num=50&page=' + page, { signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error('gm ' + r.status);
    const j = await r.json(); if (!Array.isArray(j)) throw new Error('gm shape'); return j;
  });
  part.forEach(x => { if (x && x.url && x.title && !seen.has(x.id)) { seen.add(x.id); out.push({ id: 'gm' + x.id, name: String(x.title).slice(0, 60), cat: 'feed', src: 'GameMonetize', url: x.url, thumb: x.thumb, desc: clean(x.description).slice(0, 110), tag: x.category || 'Game', genre: x.category || 'Game' }) } });
  if (!out.length) throw new Error('gm empty');
  return out;
}
/* Poki and CrazyGames: read the game links off their category pages (through the relay) */
async function sitePages(src, pages, rx, base, mkUrl) {
  return pool(pages, 4, async ([path, genre]) => {
    const r = await pfetch(base + path, { signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(src + ' ' + r.status);
    const d = new DOMParser().parseFromString(await r.text(), 'text/html'), out = [], seen = new Set();
    d.querySelectorAll('a[href]').forEach(a => {
      const m = (a.getAttribute('href') || '').match(rx); if (!m || seen.has(m[1])) return; seen.add(m[1]);
      const im = a.querySelector('img'), t = im && (im.getAttribute('src') || im.getAttribute('data-src') || ''), nm = (im && im.getAttribute('alt') || '').trim();
      out.push({ id: src.slice(0, 2) + m[1].slice(0, 40), name: (nm && nm.length < 50 ? nm : titleCase(m[1])).slice(0, 60), cat: 'feed', src, url: mkUrl(m[1]), thumb: /^https?:/.test(t || '') ? t : '', desc: 'A ' + genre.toLowerCase() + ' game on ' + src + '.', tag: genre, genre });
    });
    return out;
  });
}
const pokiFeed = () => sitePages('Poki', ['action', 'adventure', 'arcade', 'shooting', 'sports', 'racing', 'puzzle', 'strategy', 'io', 'multiplayer', '2-player', 'clicker', 'driving', 'simulation', 'girls', 'kids', 'cooking', 'platform', 'fighting', 'horror', 'card', 'board', 'word', 'idle', 'basketball', 'football', 'soccer', 'zombie', 'bike', 'sniper'].map(c => ['en/' + c, titleCase(c)]), /\/g\/([a-z0-9][a-z0-9-]+)/, 'https://poki.com/', slug => 'https://poki.com/en/g/' + slug);
const crazyFeed = () => sitePages('CrazyGames', ['io', 'racing', 'puzzle', 'shooting', 'action', 'adventure', 'sports', 'multiplayer', '2-player', 'clicker', 'driving', 'strategy', 'simulation', 'horror', 'escape', 'cooking', 'card', 'board', 'platformer', 'fighting', 'idle', 'zombie', 'minecraft', 'parkour', 'tower-defense', 'sniper', 'mini-golf', 'soccer', 'basketball', 'stickman'].map(c => ['t/' + c, titleCase(c)]), /\/game\/([a-z0-9][a-z0-9-]+)/, 'https://www.crazygames.com/', slug => 'https://www.crazygames.com/game/' + slug);
/* PC classics: the Internet Archive's DOS and Windows 3.x libraries run in the browser. Its search API lists real items, most played first. */
async function archiveFeed() {
  const cols = [['softwarelibrary_msdos_games', 500, 'DOS'], ['softwarelibrary_win3x_games', 150, 'Windows 3.x']];
  return pool(cols, 2, async ([col, rows, genre]) => {
    const r = await pfetch('https://archive.org/advancedsearch.php?q=' + encodeURIComponent('collection:' + col) + '&fl%5B%5D=identifier&fl%5B%5D=title&rows=' + rows + '&page=1&output=json&sort%5B%5D=downloads+desc', { signal: AbortSignal.timeout(25000) });
    if (!r.ok) throw new Error('archive ' + r.status);
    const j = await r.json(), docs = (j.response && j.response.docs) || [];
    return docs.filter(x => x.identifier && x.title).map(x => ({ id: 'ia' + x.identifier.slice(0, 40), name: String(Array.isArray(x.title) ? x.title[0] : x.title).slice(0, 60), cat: 'pc', src: 'Internet Archive', url: 'https://archive.org/details/' + x.identifier, thumb: 'https://archive.org/services/img/' + x.identifier, desc: genre + ' PC game that runs in the browser. Press Play on the page that opens.', tag: genre + ' PC', genre: 'PC ' + genre }));
  });
}
async function itchFeed() {
  const items = await settle(4, async page => {
    const r = await pfetch('https://itch.io/games/html5.xml' + (page > 1 ? '?page=' + page : ''), { signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error('itch ' + r.status);
    return [...new DOMParser().parseFromString(await r.text(), 'text/xml').querySelectorAll('item')];
  }), out = [], seen = new Set();
  items.forEach(it => {
    const g = n => { const e = it.getElementsByTagName(n)[0]; return e ? e.textContent : '' };
    const link = g('link').trim(), title = g('title').trim(); if (!link || !title || seen.has(link)) return; seen.add(link);
    const img = g('imageurl') || ((g('description').match(/<img[^>]+src=["']([^"']+)/i) || [])[1]) || '';
    out.push({ id: 'it' + (g('guid') || link).replace(/[^A-Za-z0-9]/g, '').slice(-24), name: title.slice(0, 60), cat: 'feed', src: 'itch.io', url: link, thumb: img.trim(), desc: clean(g('plainDescription') || g('description')).slice(0, 110) || 'Press Run game on the page that opens.', tag: 'Indie', genre: 'Indie' });
  });
  return out;
}
async function loadFeeds(force) {
  if (loading) return;
  const c = jget(FK, {});
  if (!force && c.l && c.l.length && Date.now() - c.t < 216e5) { FEED = c.l; return }
  loading = true; feedErr = false; if (!cur) body();
  await SJ.ready;
  const got = {}, order = ['GameMonetize', 'itch.io', 'Poki', 'CrazyGames', 'Internet Archive'];
  const merge = () => { /* games from all sources interleaved, so each shows up near the top; duplicates by name are dropped */
    const seen = new Set(), lists = order.map(k => (got[k] || []).filter(x => { const n = x.name.toLowerCase().replace(/[^a-z0-9]/g, ''); if (!n || seen.has(n)) return false; seen.add(n); return true }));
    const web = lists.slice(0, 4), mix = [];
    for (let i = 0; i < Math.max(0, ...web.map(l => l.length)); i++) web.forEach(l => { if (l[i]) mix.push(l[i]) });
    FEED = mix.concat(lists[4]);
    if (!cur && W && W.isConnected && root() && root().querySelector('#gmBody')) body();
  };
  let ok = 0;
  await Promise.all([[gmFeed, 'GameMonetize'], [itchFeed, 'itch.io'], [pokiFeed, 'Poki'], [crazyFeed, 'CrazyGames'], [archiveFeed, 'Internet Archive']].map(async ([fn, k]) => { try { const l = await fn(); if (l.length) { got[k] = l; ok++; merge() } } catch (e) { } }));
  loading = false;
  if (ok) jset(FK, { t: Date.now(), l: FEED.map(x => ({ id: x.id, name: x.name, cat: x.cat, src: x.src, url: x.url, thumb: x.thumb, desc: x.desc, tag: x.tag, genre: x.genre })) });
  else feedErr = true;
  if (!cur && W && W.isConnected) library();
}

function star(id) { const i = S.fav.indexOf(id); i < 0 ? S.fav.push(id) : S.fav.splice(i, 1); save(); const on = S.fav.includes(id); root().querySelectorAll('.gm-card[data-id="' + id + '"] .gm-star').forEach(b => { b.classList.toggle('on', on); b.textContent = on ? '★' : '☆' }); if (cat === 'fav') body() }
function addMine() {
  const n = W.querySelector('#gmName').value.trim(); let u = W.querySelector('#gmUrl').value.trim();
  if (!n || !u) { toast('Enter a name and a web address'); return }
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  try { new URL(u) } catch (e) { toast('That web address is not valid'); return }
  const l = jget(CKEY, []); l.push({ id: 'my' + Date.now().toString(36), name: n.slice(0, 40), url: u, desc: u.replace(/^https?:\/\//, '').slice(0, 60) }); jset(CKEY, l);
  cat = 'mine'; library(); toast('Added ' + n);
}
function delMine(id) { jset(CKEY, jget(CKEY, []).filter(x => x.id !== id)); S.fav = S.fav.filter(x => x !== id); S.recent = S.recent.filter(x => x !== id); save(); library() }

/* After a screen is drawn, quietly test the games on it through the proxy (three at a time). Dots show the result and,
   unless turned off, games that do not load disappear, so what is left is what actually plays. */
let probeGen = 0;
async function autoProbe() {
  const my = ++probeGen; await SJ.ready;
  if (my !== probeGen || direct('https://example.com/')) return;
  const ids = [...new Set([...(root() ? root().querySelectorAll('.gm-card[data-id]') : [])].map(c => c.dataset.id))];
  const todo = ids.map(id => allRaw().find(x => x.id === id)).filter(x => x && !(x.id in H) && x.cat !== 'cloud');
  let n = 0;
  const one = async () => {
    while (todo.length && my === probeGen) {
      const x = todo.shift(), ok = await probe(x); if (my !== probeGen) return;
      hset(x.id, ok); if (++n % 12 === 0) hsave();
      root() && root().querySelectorAll('.gm-card[data-id="' + CSS.escape(x.id) + '"]').forEach(c => { if (!ok && hidden(x)) { c.remove() } else { const sm = c.querySelector('small'); if (sm && !sm.querySelector('.gm-dot')) sm.insertAdjacentHTML('afterbegin', `<span class="gm-dot" title="${ok ? 'Loads through the proxy' : 'Did not load'}" style="background:${ok ? '#32d74b' : '#ff453a'}"></span>`) } });
    }
  };
  await Promise.all([one(), one(), one()]); hsave();
}
async function check() {
  await SJ.ready;
  const b = W.querySelector('#gmChk'), l = LIST.concat(mine()); let done = 0, i = 0;
  b.disabled = true;
  const one = async () => {
    while (i < l.length) {
      const x = l[i++];
      hset(x.id, await probe(x));
      b.textContent = 'Checking ' + (++done) + '/' + l.length;
    }
  };
  await Promise.all([one(), one(), one(), one()]);
  hsave(); const bad = l.filter(x => H[x.id] === false).length;
  b.disabled = false; b.textContent = 'Check links';
  if (!cur && W.isConnected) body();
  toast(bad ? bad + ' of ' + l.length + ' did not respond (red dot). Some sites block data-centre addresses.' + (hideBad() ? ' Games that do not load are hidden.' : '') : 'All ' + l.length + ' reachable');
}

/* Everything runs through the proxy. If it is not active, nothing is loaded or opened directly. */
const direct = u => proxify(u, 'proxyGames') === u && getSettings().proxyGames !== '0';
function openOut(g) { SJ.ready.then(() => { const u = proxify(g.url, 'proxyGames'); if (direct(g.url)) return toast('The proxy is not running, so this will not open outside it.'); window.open(u, '_blank', 'noopener') }) }
function play(id) {
  const g = allRaw().find(x => x.id === id); if (!g) return;
  cur = g; S.recent = [id].concat(S.recent.filter(x => x !== id)).slice(0, 12); save();
  const r = root(), cloud = g.cat === 'cloud';
  /* Cloud services load in the same proxied frame as every other game: sign-in and menus go through the Scramjet
     relay (frame-blocking headers are stripped there), and the frame carries the gamepad, microphone, camera,
     fullscreen and DRM permissions they need. The video stream itself is WebRTC and goes straight to the browser. */
  r.innerHTML = `<div class="gm" style="flex-direction:column;height:100%"><div class="gm-bar"><button id="gmBack">← Library</button><div class="t">${esc(g.name)}</div>
    <button id="gmStar" title="Favorite">${S.fav.includes(id) ? '★' : '☆'}</button><button id="gmReload" title="Reload">⟳</button><button id="gmFs" title="Full screen the game">⛶</button><button id="gmOut" title="Open in its own tab (through the proxy)">↗</button></div>
    ${cloud ? `<div class="gm-note" style="margin:0;border-radius:0;border-width:0 0 1px;padding:8px 14px;font-size:12.5px">Loaded through the proxy: sign in below and choose a game. ${g.tag ? esc(g.tag) + ' needed. ' : ''}Everything except the live video goes through the proxy; the video stream connects directly, so the network must allow the service.</div>` : ''}
    <div class="gm-frame"><div class="gm-ov" id="gmOv"><div class="gm-sp"></div><p id="gmOvT">Loading ${esc(g.name)}…</p><div class="gm-ob" id="gmOvB" hidden><button id="gmOvR">Reload</button><button id="gmOvO">Open in its own tab</button><button id="gmOvK">Keep waiting</button></div></div><iframe name="${frameName()}" id="gmFrame" title="${esc(g.name)}" allow="${ALLOW}" allowfullscreen referrerpolicy="no-referrer"></iframe></div></div>`;
  const f = r.querySelector('#gmFrame');
  const ov = r.querySelector('#gmOv'), ovT = r.querySelector('#gmOvT'), ovB = r.querySelector('#gmOvB');
  let slowT = 0, blankT = 0, wait = 0;
  /* One place decides what the person sees: a spinner while loading, a readable message when it failed or came up empty.
     (A failed load used to be black text on a black frame, so it looked like a black screen.) */
  const say = (msg, bad, buttons) => { ov.hidden = false; ov.classList.toggle('bad', !!bad); ovT.textContent = msg; ovB.hidden = !buttons };
  const go = () => {
    clearTimeout(slowT); clearTimeout(blankT); const my = ++wait;
    say('Loading ' + g.name + '…', false, false);
    f.src = 'about:blank';
    SJ.ready.then(() => { if (my !== wait) return; if (direct(g.url)) { clearTimeout(slowT); say('The proxy is not running, so this game was not loaded. Start the site with node server.mjs (see the README), then press Reload.', true, false); ovB.hidden = false; ov.querySelector('#gmOvO').hidden = ov.querySelector('#gmOvK').hidden = true; return } ov.querySelector('#gmOvO').hidden = ov.querySelector('#gmOvK').hidden = false; setTimeout(() => { if (my === wait) setSrc(f, g.url, 'proxyGames') }, 60) });
    slowT = setTimeout(() => { if (my === wait && !ov.hidden) say('Still loading… some sites are slow to start. You can keep waiting, reload, or open it in its own tab.', false, true) }, 15000);
  };
  const judge = () => {
    let d = null; try { d = f.contentDocument } catch (e) { }
    if (!d || !d.body) { ov.hidden = true; return }                /* cross-origin (proxy off): nothing to inspect */
    if (d.body.dataset && d.body.dataset.mwError) { hset(g.id, false); hsave(); return say(d.body.dataset.mwError, true, true) }
    const txt = (d.body.innerText || '').trim();
    if (/^Proxy error/i.test(txt)) { hset(g.id, false); hsave() }
    if (/^Proxy error/i.test(txt)) return say('The proxy could not load this game: ' + txt.replace(/^Proxy error:?\s*/i, '').slice(0, 200), true, true);
    ov.hidden = true;
    clearTimeout(blankT); const my = wait;
    blankT = setTimeout(() => { try { const b = f.contentDocument.body; if (my === wait && b && !b.children.length && !(b.innerText || '').trim()) { hset(g.id, false); hsave(); say('The page opened but nothing appeared. The site may be blocking this server, or it may need more time.', true, true) } } catch (e) { } }, 6000);
  };
  f.addEventListener('load', () => { if (!f.getAttribute('src') || /^about:/.test(f.getAttribute('src'))) return; clearTimeout(slowT); try { f.focus() } catch (e) { } judge() });
  r.querySelector('#gmOvR').onclick = go;
  r.querySelector('#gmOvO').onclick = () => openOut(g);
  r.querySelector('#gmOvK').onclick = () => { ov.hidden = true };
  go();
  r.querySelector('#gmBack').onclick = () => { wait++; clearTimeout(slowT); clearTimeout(blankT); f.src = 'about:blank'; library() };
  r.querySelector('#gmStar').onclick = e => { const i = S.fav.indexOf(id); i < 0 ? S.fav.push(id) : S.fav.splice(i, 1); save(); e.target.textContent = i < 0 ? '★' : '☆' };
  r.querySelector('#gmReload').onclick = go;
  r.querySelector('#gmFs').onclick = () => { (f.requestFullscreen || f.webkitRequestFullscreen || (() => toast('Full screen is not available here'))).call(f) };
  r.querySelector('#gmOut').onclick = () => openOut(g);
}

/* ---------- wire into MacWeb ----------
   The app stays hidden until the Dev password (7401) is entered in Settings > Dev. The choice is saved in this browser. */
const ON = 'macweb_games_on';
const APP = { id: 'games', name: 'Games', symbol: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5"/><circle cx="15.5" cy="11.5" r=".9"/><circle cx="18" cy="14" r=".9"/>' };
const isOn = () => { try { return localStorage.getItem(ON) === '1' } catch (e) { return false } };
function setOn(v) {
  try { v ? localStorage.setItem(ON, '1') : localStorage.removeItem(ON) } catch (e) { }
  const i = apps.findIndex(a => a.id === 'games');
  if (v && i < 0) apps.splice(apps.length - 1, 0, APP);
  if (!v) { if (i >= 0) apps.splice(i, 1); const w = $('#win-games'); if (w) w.remove() }
  launchers();
}
if (isOn()) setOn(true);
const _open = window.openApp;
window.openApp = function (id) {
  if (id !== 'games') return _open.apply(this, arguments);
  if (!isOn()) return;
  $('#cc').classList.remove('show');
  const fresh = !$('#win-games');
  W = makeWindow('games', 'Games', '<div id="gmRoot" style="height:100%"></div>');
  if (fresh) { const b = W.querySelector('.winbody'); b.style.padding = '0'; b.style.overflow = 'hidden'; movieMax(W); library(); loadFeeds(); loadPosters() }
  focusWin(W);
};
/* locking Dev again hides Games too */
const _dl = window.devLock;
if (_dl) window.devLock = function () { _dl.apply(this, arguments); if (isOn()) setOn(false) };
/* unlocking Dev with the password also switches Games on */
const _du = window.devUnlock;
if (_du) window.devUnlock = async function () {
  await _du.apply(this, arguments);
  let u = false; try { u = sessionStorage.getItem('macweb_dev') === '1' } catch (e) { }
  if (u && !isOn()) { setOn(true); toast('Games unlocked. Find it in the dock.') }
};
})();
