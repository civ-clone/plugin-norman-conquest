import i18next from 'i18next';

// The Norman Conquest: everything the campaign adds that the page names, and its story.
//
// What the story says happened is what the sources say, as English Heritage and the standard accounts read them; where
//  only one side says it, or only later writers do, the text says so. What the player is asked to do can part from it
//  (Harold may live to see the dark at Hastings), and then the text says what did happen.

i18next.addResources('en', 'civilization', {
  'HaroldsEngland.name': 'English',
  'HaroldsEngland.nation': 'England',
  'HaroldsEngland.plural': 'English',
  'WilliamsNormandy.name': 'Norman',
  'WilliamsNormandy.nation': 'Normandy',
  'WilliamsNormandy.plural': 'Normans',
  'HardradasNorway.name': 'Norwegian',
  'HardradasNorway.nation': 'Norway',
  'HardradasNorway.plural': 'Norwegians',

  'Leader.HaroldGodwinson.name': 'Harold Godwinson',
  'Leader.MorcarOfNorthumbria.name': 'Morcar of Northumbria',
  'Leader.EdgarTheAetheling.name': 'Edgar the Ætheling',
  'Leader.WilliamOfNormandy.name': 'William of Normandy',
  'Leader.HaraldSigurdsson.name': 'Harald Hardrada',
});

i18next.addResources('en', 'unit', {
  'Huscarl.name': 'Huscarls',
  'Fyrdman.name': 'Fyrdmen',
  'NormanKnight.name': 'Norman Knights',
  'NormanFoot.name': 'Norman Foot Soldiers',
  'NormanArcher.name': 'Norman Archers',
  'NormanShip.name': 'Norman Ship',
  'NorseWarrior.name': 'Norse Warriors',
  'BridgeAxeman.name': 'Axeman of the Bridge',
  'KingHarold.name': 'King Harold',
  'DukeWilliam.name': 'Duke William',
  'KingHardrada.name': 'Harald Hardrada',
  'EarlTostig.name': 'Earl Tostig',
  'EarlEdwin.name': 'Earl Edwin',
  'EarlMorcar.name': 'Earl Morcar',
});

i18next.addResources('en', 'city', {
  'Improvement.NormanCastle.name': 'Norman Castle',
});

// Who comes onto the field after a chapter has begun, by the arrival's id, and what is said when somebody breaks ranks.
i18next.addResources('en', 'notification', {
  'NormanConquest.arrivals.hardrada.title': 'Hardrada is on the field',
  'NormanConquest.arrivals.hardrada.body':
    'Harald Hardrada has come up from the ships with his best men, under the raven banner.',
  'NormanConquest.arrivals.round-the-marsh.title': 'Men in the marsh',
  'NormanConquest.arrivals.round-the-marsh.body':
    'Earl Tostig is coming round by the far side of the marsh, behind the English line.',
  'NormanConquest.arrivals.orre.title': 'Orri’s storm',
  'NormanConquest.arrivals.orre.body':
    'Eystein Orri and the men left with the ships have reached the field from the south, in their mail.',
  'NormanConquest.arrivals.men-of-sussex.title': 'The men of Sussex',
  'NormanConquest.arrivals.men-of-sussex.body':
    'The men of Sussex have gathered north of Pevensey to drive the invaders out.',
  'NormanConquest.arrivals.men-of-kent.title': 'The men of Kent',
  'NormanConquest.arrivals.men-of-kent.body':
    'The men of Kent are gathering north-east of Hastings.',
  'NormanConquest.arrivals.harolds-riders.title': 'Harold is coming',
  'NormanConquest.arrivals.harolds-riders.body':
    'The first of Harold’s own men are out of the Weald, north of Hastings. The rest of his army is behind them.',
  'NormanConquest.arrivals.still-coming-in.title': 'More men on the hill',
  'NormanConquest.arrivals.still-coming-in.body':
    'More of the English have come in by the London road, behind the ridge.',
  'NormanConquest.arrivals.the-last-of-the-shires.title':
    'The last of the shires',
  'NormanConquest.arrivals.the-last-of-the-shires.body':
    'The last of the men on the road have reached the English line.',
  'NormanConquest.arrivals.fresh-horses.title': 'Fresh horses',
  'NormanConquest.arrivals.fresh-horses.body':
    'Knights who lost their horses have found others, and more foot have come up with them from Telham Hill.',
  'NormanConquest.arrivals.more-ships.title': 'More ships',
  'NormanConquest.arrivals.more-ships.body':
    'More men have crossed from Normandy, and are at Hastings.',

  'NormanConquest.they-followed.title': 'They have broken ranks',
  'NormanConquest.they-followed.body':
    'Some of them have left the line to come after us. Turn on them before they get back to it.',
  'NormanConquest.broke-ranks.title': 'Our men have broken ranks',
  'NormanConquest.broke-ranks.body':
    'Some of our men have run after the enemy, and left the line. Get them back to it.',
});

// What a soldier in the line has from it, beside what he is doing.
i18next.addResources('en', 'default', {
  'NormanConquest.shield-wall': 'Shield wall',
});

i18next.addResources('en', 'default', {
  // The chapters' rule sets, wherever a game or a save is named by its rules.
  'PluginSet.norman-conquest-fulford': '1066: The Road to York',
  'PluginSet.norman-conquest-stamford-bridge': '1066: Stamford Bridge',
  'PluginSet.norman-conquest-crossing': '1066: The Crossing',
  'PluginSet.norman-conquest-senlac': '1066: The Shield Wall',
  'PluginSet.norman-conquest-hastings': '1066: Hastings',
  'PluginSet.norman-conquest-crown': '1066: The Crown',

  'Scenario.norman-conquest-fulford.name': 'The Road to York',
  'Scenario.norman-conquest-fulford.description':
    'Fulford, 20 September 1066: two young earls against Harald Hardrada.',
  'Scenario.norman-conquest-stamford-bridge.name': 'Stamford Bridge',
  'Scenario.norman-conquest-stamford-bridge.description':
    'Stamford Bridge, 25 September 1066: Harold surprises the Norse.',
  'Scenario.norman-conquest-crossing.name': 'The Crossing',
  'Scenario.norman-conquest-crossing.description':
    'The Channel, September and October 1066: William lands in England.',
  'Scenario.norman-conquest-senlac.name': 'The Shield Wall',
  'Scenario.norman-conquest-senlac.description':
    'Hastings, 14 October 1066, as Harold saw it from the top of the hill.',
  'Scenario.norman-conquest-hastings.name': 'Hastings',
  'Scenario.norman-conquest-hastings.description':
    'Hastings, 14 October 1066, as William saw it from the bottom of the hill.',
  'Scenario.norman-conquest-crown.name': 'The Crown',
  'Scenario.norman-conquest-crown.description':
    'October to December 1066: William’s march from Hastings to Westminster.',

  // The ends of a chapter, wherever they are said other than by the campaign.
  'GameOver.norman-conquest-won.title': 'The chapter is won',
  'GameOver.norman-conquest-won.body':
    '{{leader}} of {{nation}} has done what was to be done.',
  'GameOver.norman-conquest-lost.title': 'The chapter is lost',
  'GameOver.norman-conquest-lost.body':
    'What {{leader}} of {{nation}} had to do cannot be done now.',
  'HallOfFame.reason.norman-conquest-won': 'Won a chapter of 1066',
  'HallOfFame.reason.norman-conquest-lost': 'Lost a chapter of 1066',

  'Civilopedia.text.Huscarl':
    'The sworn household men of the king and his earls: mailed, trained, and armed with a long-handled axe that could cut down a horse and its rider. They rode to battle and fought on foot.\n\nSide by side with others in the line they make a shield wall. Each soldier beside them adds a tenth to their defence, up to three tenths.',
  'Civilopedia.text.Fyrdman':
    'Men of the shires, called out to serve the king with spear and shield. They could be kept only so long: in September 1066 the army that had watched the south coast all summer went home, its food gone.\n\nBrave behind a shield wall and quick to break one, they are the likeliest to run after an enemy who rides away. Each soldier beside them adds a tenth to their defence, up to three tenths.',
  'Civilopedia.text.NormanKnight':
    'Mounted soldiers in mail, with lance, sword and long shield. They strike hardest of all and move two tiles a turn, but a shield wall stands against a horse as it does against a man on foot.\n\nWhen a knight steps back from fyrdmen, some of them may leave their line to follow. That is one way to take a hill that cannot be stormed.',
  'Civilopedia.text.NormanFoot':
    'Foot soldiers in mail, with spear and sword, from Normandy, Brittany, Flanders and France. They went up the hill at Hastings after the archers and before the horse.\n\nThey hold ground, or a town, as well as the knights do, and are sooner raised.',
  'Civilopedia.text.NormanArcher':
    'Archers with short bows, and some with crossbows, mostly without mail. The English had few of their own.\n\nThey are weak when attacked, but come to little harm when they do the attacking: use them to wear a line down before others strike it. A shield wall is no shelter from them.',
  'Civilopedia.text.NormanShip':
    'One of the open ships built for the invasion in the spring and summer of 1066. It carries three units, horses and all.',
  'Civilopedia.text.NorseWarrior':
    'Men of Harald Hardrada’s host, from Norway, Orkney and beyond, with round shields, spears and axes. At Stamford Bridge many had left their mail with the ships, or so the sagas say.\n\nEach soldier beside them adds a tenth to their defence, up to three tenths.',
  'Civilopedia.text.BridgeAxeman':
    'A man who held the bridge over the Derwent alone, it is said, until someone floated beneath it and speared him from below. The story is a late addition to one manuscript of the Anglo-Saxon Chronicle, and may be only a story.\n\nFyrdmen strike twice as hard at him with their spears as at anyone else, and are easier spared than huscarls.',
  'Civilopedia.text.KingHarold':
    'Harold Godwinson, earl of Wessex and then king: the richest man in England after King Edward, and an experienced soldier.\n\nThose beside him fight a quarter harder. If he falls, all is lost.',
  'Civilopedia.text.DukeWilliam':
    'William, duke of Normandy from the age of about seven, who had spent his life fighting to keep it.\n\nThose beside him fight a quarter harder. If he falls, all is lost.',
  'Civilopedia.text.KingHardrada':
    'Harald Sigurdsson, king of Norway, whom later writers called Hardrada, the hard ruler. In his youth he had fought for the emperors at Constantinople.\n\nThose beside him fight a quarter harder.',
  'Civilopedia.text.EarlTostig':
    'Tostig Godwinson, Harold’s brother. Northumbria rose against him in 1065 and threw him out, and he came back in 1066 with the king of Norway.\n\nThose beside him fight a quarter harder.',
  'Civilopedia.text.EarlEdwin':
    'Edwin, earl of Mercia, a young man in 1066, and brother to Morcar.\n\nThose beside him fight a quarter harder. The north cannot spare him.',
  'Civilopedia.text.EarlMorcar':
    'Morcar, earl of Northumbria since the rising against Tostig the year before, and brother to Edwin.\n\nThose beside him fight a quarter harder. The north cannot spare him.',
  'Civilopedia.text.NormanCastle':
    'A mound of earth with a timber tower on it, and a ditch and a bank about it. William had one built at Hastings within days of landing: the Bayeux Tapestry shows the men digging.\n\nWhoever holds the town is harder to drive out of it.',
});

i18next.addResources('en', 'default', {
  'Campaign.norman-conquest.name': '1066: The Norman Conquest',
  'Campaign.norman-conquest.description':
    'The year three men claimed the crown of England, told from both sides: by Harold, who wore it, and by William, who took it.',
  'Campaign.norman-conquest.introduction':
    'King Edward of England died on 5 January 1066, and left no child. The next day Harold Godwinson, the greatest of his earls, was crowned king.\n\nAcross the Channel, Duke William of Normandy said that the crown had been promised to him, and that Harold had sworn to help him to it. In Norway, King Harald Hardrada had a claim of his own. In April a star with a tail hung over England for a week, and people asked what it meant.\n\nBy the end of the year two of the three were dead. This is how it happened, in six chapters. Win each to open the next.',

  'Campaign.norman-conquest.chapters.fulford.title': 'The Road to York',
  'Campaign.norman-conquest.chapters.fulford.when': '20 September 1066',
  'Campaign.norman-conquest.chapters.fulford.briefing':
    'All summer Harold has kept an army on the south coast, watching for William. On 8 September, with the food gone and the harvest waiting, he sent it home.\n\nThen word came from the north. Harald Hardrada has sailed up the Humber with some 300 ships, and with him is Tostig, Harold’s own brother, who wants his earldom back. They are marching on York.\n\nHarold is days away. Between the Norse and the city stand only two young brothers, Earl Edwin and Earl Morcar, drawn up behind a beck at Fulford with the river on one side and a marsh on the other.\n\nYou are Morcar. Keep your men shoulder to shoulder, as every soldier in a line shields the next. You cannot win this field, but you can make the Norse pay for it. Then bring both earls back to York alive.',
  'Campaign.norman-conquest.chapters.fulford.won':
    'The line is broken, but both earls are alive, and the Norse have paid for the road.\n\nSo it was on the day: a hard fight, the Anglo-Saxon Chronicle says, with a great many killed on both sides, and the Norse left with the field. The sagas, written down long after in Iceland, have the English push the weaker end of the Norse line back into the marsh, until Hardrada came in with his best men and broke them against the river. York opened its gates and gave hostages, and the Norse went to wait for more of them at a crossing of the Derwent, called Stamford Bridge.\n\nThey did not know that Harold was already on the road.',
  'Campaign.norman-conquest.chapters.fulford.lost':
    'An earl is dead, or the day has gone with the Norse not made to pay or an earl still outside York.\n\nIn 1066 both brothers got away. Hold the beck while it can be held, let the Norse come to your shields, and start the earls for York before Tostig is round the marsh.',

  'Campaign.norman-conquest.chapters.stamford-bridge.title': 'Stamford Bridge',
  'Campaign.norman-conquest.chapters.stamford-bridge.when': '25 September 1066',
  'Campaign.norman-conquest.chapters.stamford-bridge.briefing':
    'Harold did not wait to hear how it ended at Fulford. He called his men together and drove them north, some 190 miles in little more than a week, and gathered others as he went. He was at Tadcaster on 24 September and marched straight through York the next morning.\n\nThe Norse are at Stamford Bridge, in the sun, some on this bank of the Derwent and the rest beyond it. They are waiting for hostages. It is a warm day, the sagas say, and many have left their mail with the ships.\n\nThey have only now seen the dust on the road, and under it the glint of weapons, shining like ice, as an Icelander told it long after.\n\nYou are Harold. Get across the bridge, and leave no army here to come back.',
  'Campaign.norman-conquest.chapters.stamford-bridge.won':
    'Hardrada is dead, and Tostig with him. Harold let the king’s son Olaf go home, on his word never to come back. The Norse had come in some 300 ships. Twenty-four were enough to take away the living.\n\nIt was one of the greatest victories an English king had won, and he had a few days to enjoy it.\n\nOn 27 September the wind in the Channel went round to the south.',
  'Campaign.norman-conquest.chapters.stamford-bridge.lost':
    'The Norse still hold the field, and the north with it.\n\nIn 1066 the bridge was forced, and the Norse line beyond it was broken before the men from the ships could come. Do not spend your huscarls on the bridge if fyrdmen’s spears will do, get over in strength, and go for the two leaders together.',

  'Campaign.norman-conquest.chapters.crossing.title': 'The Crossing',
  'Campaign.norman-conquest.chapters.crossing.when':
    '27 September to 13 October 1066',
  'Campaign.norman-conquest.chapters.crossing.briefing':
    'Now the other side of the story.\n\nWilliam of Normandy says that King Edward, his kinsman, promised him the crown. He says that Harold, who had been in his hands a year or two before, swore on holy relics to help him to it. Norman writers make much of the oath. The Anglo-Saxon Chronicle, written in England at the time, does not mention it.\n\nHe has spent the year building ships and gathering men, from Brittany, Flanders and France as well as Normandy. Storms drove the fleet along the coast to Saint-Valery, and there it has lain while the wind blew the wrong way. The relics of the saint have been carried out, and everyone has prayed for a south wind. Today, 27 September, it has come.\n\nYou are William. Get your army over the Channel, take Pevensey and Hastings, build a castle, and be there when Harold comes.',
  'Campaign.norman-conquest.chapters.crossing.won':
    'The Normans are ashore, and there is a castle at Hastings.\n\nNobody met them on the beach. For two weeks they stayed close to their ships and lived off the country, burning and taking what they needed. It was Harold’s own country, and that may have been why.\n\nHarold heard that they had landed soon after his victory in the north. He came south as fast as he had gone, stopped about a week in London, and would not wait for more men. On the evening of 13 October he reached the edge of the Weald, and an old apple tree on a hill.',
  'Campaign.norman-conquest.chapters.crossing.lost':
    'The invasion has failed. William is dead, or has no hold on the coast that will last until Harold comes.\n\nIn 1066 he crossed in a night, with nobody waiting for him. Fill the ships before they sail, go back for those left behind, and put a castle in Hastings as soon as it is yours. William’s gold will hurry it.',

  'Campaign.norman-conquest.chapters.senlac.title': 'The Shield Wall',
  'Campaign.norman-conquest.chapters.senlac.when':
    '14 October 1066, for Harold',
  'Campaign.norman-conquest.chapters.senlac.briefing':
    'Harold has brought perhaps 7,000 men to a ridge across the London road. Many are worn out, some are still on their way, and Edwin and Morcar are not with him. William was up before dawn, and is already at the foot of the slope with about as many: archers, foot and some 2,000 horse.\n\nThe English have few archers and will fight on foot. But they have the hill. They stand shield to shield along the top of it, the huscarls in the front with their axes, and Harold’s standard behind them.\n\nIt is nine in the morning. By half past five the light will be gone.\n\nYou are Harold. Hold the ridge until dark, and stay alive. Do not let your men chase anyone down the slope.\n\nThis chapter asks what might have been. The next tells what was.',
  'Campaign.norman-conquest.chapters.senlac.won':
    'It is dark, the king is alive, and the English still hold the hill. William has nowhere to go but the sea.\n\nIt very nearly happened. The line stood for most of a long day, which was rare when most battles were over in an hour or two. More men were on their way, and William could get none that week. Another hour might have been enough.\n\nBut it is not what happened. Now go down to the foot of the hill.',
  'Campaign.norman-conquest.chapters.senlac.lost':
    'The ridge is lost, and England with it.\n\nThis is how it did end. Late in the afternoon there were too few men left to fill the gaps, and the king was killed among them.\n\nTo do better than Harold, keep the line whole. Move men into a gap at once, put the hurt behind the wall, keep the king out of the front, and do not follow the horsemen when they ride off.',

  'Campaign.norman-conquest.chapters.hastings.title': 'Hastings',
  'Campaign.norman-conquest.chapters.hastings.when':
    '14 October 1066, for William',
  'Campaign.norman-conquest.chapters.hastings.briefing':
    'The same morning, from the bottom of the hill.\n\nThe Bretons are on the left, the Normans in the middle, and the French and Flemings on the right. The archers are in front, the foot behind them, and the horse behind those. Above them is a wall of shields from one end of the ridge to the other.\n\nThey have to break it today. They are in a hostile country with their backs to the sea, and Harold will have more men tomorrow.\n\nYou are William. Wear the wall down with arrows, strike where it is thin, and if it will not break, make it come to you: when your knights ride away from fyrdmen, some of them may follow. Kill Harold before the light goes.',
  'Campaign.norman-conquest.chapters.hastings.won':
    'King Harold is dead, and his brothers Gyrth and Leofwine with him.\n\nNobody can say for certain how he died. An early account from Italy, which survives only in a later French version, has him struck by an arrow in the eye. Another tells of four knights who cut him down. The Bayeux Tapestry may show either, or both.\n\nThe English fled as it grew dark, and some turned in the half-light and killed the horsemen who followed them over broken ground. Years later William founded an abbey here, and it is said the high altar was set on the spot where Harold fell. The town around it is called Battle.\n\nBut nobody has offered William the crown.',
  'Campaign.norman-conquest.chapters.hastings.lost':
    'The light has gone, or the duke has, and the English still stand on the hill.\n\nIn 1066 it took all day. Send the archers first and keep at it, so that the foot and the horse strike men who are already hurt. Draw the English down a few at a time, and keep the knights together with the duke for the last attack.',

  'Campaign.norman-conquest.chapters.crown.title': 'The Crown',
  'Campaign.norman-conquest.chapters.crown.when': 'October to December 1066',
  'Campaign.norman-conquest.chapters.crown.briefing':
    'William waited at Hastings for the English to come and submit. Nobody came. In London those who were left had chosen a new king: Edgar the Ætheling, a boy of the old royal house.\n\nLondon is too strong to storm, and there is one bridge. So William will go round. First the coast, to keep the way open for more ships from Normandy. Then Canterbury and Winchester. Then west, over the Thames at Wallingford, and back towards London from the north, until the city stands alone.\n\nYou are William. Take the towns one after another, bring London’s leaders to you at Berkhamsted, and be in the city by Christmas Day.',
  'Campaign.norman-conquest.chapters.crown.won':
    'On Christmas Day 1066, in Westminster Abbey, Archbishop Ealdred of York set the crown on William’s head.\n\nEven then it went wrong. The people inside were asked in English and in French whether they would have him as king, and shouted that they would. The guards outside took the noise for a riot, and set fire to the houses round about. The crowd ran out, and the service was finished by a few shaking priests, over a king who was shaking too.\n\nThe fighting was not over. There were risings for years, and what William did to put down the north in the winter of 1069 was remembered with horror. But England never had an English-speaking court again until long after everyone in this story was dead. Its castles and cathedrals and a great many of its words are Norman still.\n\nHarold had been king for forty weeks and a day.',
  'Campaign.norman-conquest.chapters.crown.lost':
    'Christmas has come with no crown for William, or the duke has not lived to see it.\n\nIn 1066 the towns gave up one by one, most without a fight. Do not storm London or its bridge. Send some of the army to Dover and Canterbury and some west to Winchester at the same time, then cross at Wallingford and take the duke himself to Berkhamsted. Keep him with the army, and leave him time to reach London from there.',
});

// What each chapter asks, by each step's id: a title, the story shown while it is the step in hand, and what is said
//  once it is done. A blank line parts what happened from what is asked.
i18next.addResources('en', 'default', {
  'Objectives.norman-conquest-fulford-make-them-pay.title':
    'Make them pay for the road',
  'Objectives.norman-conquest-fulford-make-them-pay.story':
    'The Norse are coming up the road from Riccall, where they have left their ships, and not all of them are here yet. The beck in front of you is the best place to meet them.\n\nBeat six of the Norse, and keep both earls alive.',
  'Objectives.norman-conquest-fulford-make-them-pay.completed':
    'The Norse have paid dearly.\n\nThe English did well at first, the sagas say, and drove one end of the Norse line back into the marsh.',

  'Objectives.norman-conquest-fulford-back-to-york.title':
    'Bring the earls back to York',
  'Objectives.norman-conquest-fulford-back-to-york.story':
    'Hardrada’s best men are on the field and Tostig is coming round the marsh. Nothing more can be done here, and Harold will need the north to have its earls.\n\nGet Earl Edwin and Earl Morcar into York, or to its gates: the tiles around it.',
  'Objectives.norman-conquest-fulford-back-to-york.completed':
    'Both earls are back in York.\n\nMany of those with them were not so lucky. So many fell in the marsh, the sagas say, that the Norse could cross it dry-shod.',

  'Objectives.norman-conquest-stamford-bridge-take-the-bridge.title':
    'Take the bridge',
  'Objectives.norman-conquest-stamford-bridge-take-the-bridge.story':
    'The Norse on this bank are running for the bridge, so that the rest can form a line behind it. One huge man with an axe has stopped in the middle, it is said, and nobody can get past him.\n\nGet three units across the Derwent.',
  'Objectives.norman-conquest-stamford-bridge-take-the-bridge.completed':
    'The English are over the river.\n\nIn the story a man floated under the bridge, and speared the Norseman from below through a gap in the planks.',

  'Objectives.norman-conquest-stamford-bridge-hardrada.title':
    'Bring down Harald Hardrada',
  'Objectives.norman-conquest-stamford-bridge-hardrada.story':
    'Before the battle, an Icelander wrote long after, a rider asked what Harold would give the king of Norway. “Seven feet of English ground,” was the answer, “or as much more as he is taller than other men.”\n\nBeat Harald Hardrada.',
  'Objectives.norman-conquest-stamford-bridge-hardrada.completed':
    'Harald Hardrada is dead.\n\nHe was killed by an arrow in the throat, the sagas say. He had been king of Norway for twenty years.',

  'Objectives.norman-conquest-stamford-bridge-tostig.title':
    'Bring down Earl Tostig',
  'Objectives.norman-conquest-stamford-bridge-tostig.story':
    'Tostig is Harold’s brother. The same tale has Harold offer him a third of the kingdom to change sides, and Tostig refuse to have it said that he had led the king of Norway to his death.\n\nBeat Earl Tostig.',
  'Objectives.norman-conquest-stamford-bridge-tostig.completed':
    'Tostig is dead.\n\nHe is said to have been buried at York.',

  'Objectives.norman-conquest-stamford-bridge-orres-storm.title':
    'Weather Orri’s storm',
  'Objectives.norman-conquest-stamford-bridge-orres-storm.story':
    'Eystein Orri, who was to marry Hardrada’s daughter, is coming from the ships at Riccall with the men who were left there: at a run, the sagas say, in full mail in the heat.\n\nStop them when they come from the south. Leave no more than three of the Norse on the field.',
  'Objectives.norman-conquest-stamford-bridge-orres-storm.completed':
    'The last of the Norse are broken.\n\nThe sagas call it the hardest fighting of the day, and say that it was remembered as Orri’s storm, and that some of those men died of nothing but the run.',

  'Objectives.norman-conquest-crossing-cross.title': 'Cross the Channel',
  'Objectives.norman-conquest-crossing-cross.story':
    'The wind was in the wrong quarter for weeks. Now it blows from the south, and the fleet can sail.\n\nPut your men aboard the ships, cross to the other side, and land five units on the coast of Sussex, between Pevensey and Hastings.',
  'Objectives.norman-conquest-crossing-cross.completed':
    'The Normans have landed.\n\nThey crossed in the night of 27 September and came ashore at Pevensey in the morning. No army and no fleet was there to stop them.',

  'Objectives.norman-conquest-crossing-pevensey.title': 'Take Pevensey',
  'Objectives.norman-conquest-crossing-pevensey.story':
    'Pevensey has a harbour, and the walls of an old Roman fort with nobody in it.\n\nTake Pevensey.',
  'Objectives.norman-conquest-crossing-pevensey.completed':
    'Pevensey is taken.\n\nWilliam’s men dug a ditch across one end of the Roman fort, and had their first stronghold in England.',

  'Objectives.norman-conquest-crossing-castle.title':
    'Build a castle at Hastings',
  'Objectives.norman-conquest-crossing-castle.story':
    'Hastings has a better harbour and a road to London, and is easier to hold.\n\nTake Hastings, and build a Norman Castle. You have the gold to hurry it.',
  'Objectives.norman-conquest-crossing-castle.completed':
    'There is a castle at Hastings.\n\nThe Bayeux Tapestry shows it going up: men with spades heaping a mound, and two of them hitting each other over the head.',

  'Objectives.norman-conquest-crossing-until-harold-comes.title':
    'Hold Hastings until Harold comes',
  'Objectives.norman-conquest-crossing-until-harold-comes.story':
    'Harold has heard, and is on his way south. No account tells of more than raiding before he came, but here the men of Sussex and Kent will not wait for him, and the first of his own riders are ahead of him.\n\nStill hold Hastings when 13 October comes.',
  'Objectives.norman-conquest-crossing-until-harold-comes.completed':
    'Hastings is held, and Harold is a few miles off.\n\nWilliam’s scouts told him that same evening, and he had his men stand to arms all night.',

  'Objectives.norman-conquest-senlac-the-morning.title':
    'Hold through the morning',
  'Objectives.norman-conquest-senlac-the-morning.story':
    'The archers come first, shooting uphill, and most of what they shoot sticks in the shields or goes over. Then come the foot, and then the horse.\n\nHold the ridge until noon. Keep Harold alive, and more than three units on the hill.',
  'Objectives.norman-conquest-senlac-the-morning.completed':
    'It is noon, and the line has held.\n\nThe Bretons gave way first, and some of the English ran down after them and were cut off at the bottom and killed.',

  'Objectives.norman-conquest-senlac-the-afternoon.title':
    'Hold through the afternoon',
  'Objectives.norman-conquest-senlac-the-afternoon.story':
    'The horsemen come up, and turn, and ride away again. Norman writers say that they did it on purpose, twice, to draw the English off the hill.\n\nHold the ridge until three o’clock, and let them go.',
  'Objectives.norman-conquest-senlac-the-afternoon.completed':
    'It is three o’clock, and the English still hold the ridge.\n\nBy now the line was thinner. A Norman wrote that the dead could hardly fall, they were packed so close.',

  'Objectives.norman-conquest-senlac-until-dark.title': 'Hold until dark',
  'Objectives.norman-conquest-senlac-until-dark.story':
    'William has nothing left to try but everything at once. Later writers say that he had the archers shoot high, to drop their arrows behind the shields.\n\nHold the ridge until it is dark, with Harold alive.',
  'Objectives.norman-conquest-senlac-until-dark.completed':
    'The light has gone, and the English have not.\n\nIt was in this last hour that Harold was killed.',

  'Objectives.norman-conquest-hastings-kill-harold.title': 'Kill King Harold',
  'Objectives.norman-conquest-hastings-kill-harold.story':
    'Harold’s standard is at the top of the hill, with his household men about it. While he lives the English will stand.\n\nKill King Harold before it is dark.',
  'Objectives.norman-conquest-hastings-kill-harold.completed':
    'King Harold is dead.\n\nWhen it was known, the English at last began to leave the hill.',

  'Objectives.norman-conquest-hastings-first-attack.title':
    'Send in the first attack',
  'Objectives.norman-conquest-hastings-first-attack.story':
    'The archers go up first, then the foot, then the horse.\n\nBeat two of the English.',
  'Objectives.norman-conquest-hastings-first-attack.completed':
    'The first attack has gone in, and the wall still stands.\n\nIt was thrown back. On the left the Bretons broke and ran, and the men beside them began to go too.',

  'Objectives.norman-conquest-hastings-lift-the-helm.title':
    'Show them your face',
  'Objectives.norman-conquest-hastings-lift-the-helm.story':
    'A shout has gone along the line that the duke is dead. He must be seen where they are running.\n\nTake Duke William to the left of the field, below the western end of the ridge.',
  'Objectives.norman-conquest-hastings-lift-the-helm.completed':
    'They have seen him, and they are turning round.\n\nWilliam pushed back his helmet and shouted that he was alive, and with God’s help would win. The Bayeux Tapestry shows him doing it.',

  'Objectives.norman-conquest-hastings-draw-them-down.title':
    'Draw them off the hill',
  'Objectives.norman-conquest-hastings-draw-them-down.story':
    'The English who ran after the Bretons were easy to kill. Twice more that day, William’s own chaplain wrote, the knights rode off as if they were beaten. Some historians doubt that it was planned.\n\nBring knights up beside the fyrdmen, and ride away again. Have two of them break ranks to follow you.',
  'Objectives.norman-conquest-hastings-draw-them-down.completed':
    'They have come down after you, and left holes in the wall.\n\nEach time fewer went back up.',

  'Objectives.norman-conquest-crown-dover.title': 'Take Dover',
  'Objectives.norman-conquest-crown-dover.story':
    'On the way William will stop at Romney, where some of his men who landed at the wrong place were killed. Then comes Dover, on its cliff, with the shortest crossing of the Channel below it.\n\nTake Dover.',
  'Objectives.norman-conquest-crown-dover.completed':
    'Dover is taken.\n\nIt gave up without a fight, and was partly burned all the same. William stayed to strengthen it, and many of his men fell sick there.',

  'Objectives.norman-conquest-crown-canterbury.title': 'Take Canterbury',
  'Objectives.norman-conquest-crown-canterbury.story':
    'Canterbury has the first church in England, and an archbishop, Stigand, who is with those who chose Edgar in London.\n\nTake Canterbury.',
  'Objectives.norman-conquest-crown-canterbury.completed':
    'Canterbury is taken.\n\nIts people came out to meet William and submitted before he reached them.',

  'Objectives.norman-conquest-crown-winchester.title': 'Take Winchester',
  'Objectives.norman-conquest-crown-winchester.story':
    'Winchester is where the kings of England keep their treasure. It belongs now to Edith: King Edward’s widow, and Harold’s sister.\n\nTake Winchester.',
  'Objectives.norman-conquest-crown-winchester.completed':
    'Winchester is taken.\n\nWilliam sent to ask for its submission, and Edith and the chief men of the city agreed to give it.',

  'Objectives.norman-conquest-crown-wallingford.title':
    'Cross the Thames at Wallingford',
  'Objectives.norman-conquest-crown-wallingford.story':
    'Norman horsemen went to look at London Bridge, drove back the men who came out of the city at them, and burned Southwark. They did not try to cross. The next good crossing is far up the river.\n\nTake Wallingford.',
  'Objectives.norman-conquest-crown-wallingford.completed':
    'William’s army is over the Thames.\n\nAt Wallingford Archbishop Stigand came to him, and was the first of Edgar’s great men to change sides.',

  'Objectives.norman-conquest-crown-berkhamsted.title':
    'Take the duke to Berkhamsted',
  'Objectives.norman-conquest-crown-berkhamsted.story':
    'London is cut off, and those inside it know it.\n\nTake Duke William to Berkhamsted, in the hills north-west of London, and the city’s leaders will come out to him.',
  'Objectives.norman-conquest-crown-berkhamsted.completed':
    'England has submitted.\n\nEdgar came, with Archbishop Ealdred, Edwin and Morcar, and the chief men of London. They swore to obey William, and he promised to be a good lord to them. “It was great folly,” the Anglo-Saxon Chronicle said, that they had not done it sooner.',

  'Objectives.norman-conquest-crown-crowned.title': 'Ride into London',
  'Objectives.norman-conquest-crown-crowned.story':
    'The way is open, and the abbey King Edward built at Westminster is ready for a coronation.\n\nLondon is yours. Bring Duke William there, or to Westminster beside it, by Christmas Day.',
  'Objectives.norman-conquest-crown-crowned.completed':
    'William is in London, and is to be king.\n\nHe was crowned on Christmas Day.',
});

// The ground of each chapter, as its map letters it.
i18next.addResources('en', 'default', {
  'Landmarks.norman-conquest-fulford-ouse.name': 'River Ouse',
  'Landmarks.norman-conquest-fulford-beck.name': 'Germany Beck',
  'Landmarks.norman-conquest-fulford-fordland.name': 'Fordlands',
  'Landmarks.norman-conquest-stamford-bridge-derwent.name': 'River Derwent',
  'Landmarks.norman-conquest-stamford-bridge-battle-flats.name': 'Battle Flats',
  'Landmarks.norman-conquest-crossing-channel.name': 'English Channel',
  'Landmarks.norman-conquest-crossing-weald.name': 'Weald',
  'Landmarks.norman-conquest-crossing-romney-marsh.name': 'Romney Marsh',
  'Landmarks.norman-conquest-senlac-ridge.name': 'Senlac Hill',
  'Landmarks.norman-conquest-senlac-weald.name': 'Weald',
  'Landmarks.norman-conquest-senlac-telham-hill.name': 'Telham Hill',
  'Landmarks.norman-conquest-hastings-ridge.name': 'Senlac Hill',
  'Landmarks.norman-conquest-hastings-weald.name': 'Weald',
  'Landmarks.norman-conquest-hastings-telham-hill.name': 'Telham Hill',
  'Landmarks.norman-conquest-crown-thames.name': 'River Thames',
  'Landmarks.norman-conquest-crown-weald.name': 'Weald',
  'Landmarks.norman-conquest-crown-chilterns.name': 'Chiltern Hills',
  'Landmarks.norman-conquest-crown-berkhamsted.name': 'Berkhamsted',
});
