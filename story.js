/* AFTERTIDE • Wai's log
   Each signed sheet opens one of two versions of the following chapter.
   Route and chapter indices are zero-based. */
(function (root, build) {
  'use strict';
  const story = build();
  if (typeof module !== 'undefined' && module.exports) module.exports = story;
  if (root) root.Story = story;
})(typeof window === 'undefined' ? null : window, function () {
  'use strict';

  const cast = [
    {
      name: 'Lin Wai', role: 'Hydrographic surveyor',
      appearance: '54 · Silver-black bob, rust raincoat',
      bio: 'You map the sea floor. After thirty years of answering questions to the nearest centimetre, you still say “a while ago” when people ask about Kit.'
    },
    {
      name: 'Lin Kit', role: 'Ferry master',
      appearance: '59 · Cropped white hair, brass buttons',
      bio: 'Your older sister. Once turned a ferry round for a man who had left his dentures in the tea shop. Gives every apprentice one immaculate white shirt.'
    },
    {
      name: 'Samir Dar', role: 'Survey diver',
      appearance: '47 · Amber glasses, green overalls',
      bio: 'Your oldest friend on the crew. Dives by touch in the brown water off the docks. He gives terrible news very gently and good news at the top of his voice.'
    },
    {
      name: 'Fong Mei', role: 'Keeper of charts',
      appearance: '67 · Silver streak, plum silk, jade bangle',
      bio: 'Mei trained you to read a coast through the holes left by a surveyor’s dividers. She distrusts a tidy desk. She keeps a clean one.'
    }
  ];

  function choice(label, detail, result, tag) { return {label, detail, result, tag}; }
  const open = (l,d,r) => choice(l,d,r,'public');
  const seal = (l,d,r) => choice(l,d,r,'private');
  const decide = (l,d,r) => choice(l,d,r,'final');

  const chapters = [
    {
      title: 'The burnt one', place: 'North Point Pier', time: '08:10',
      intro: [
        'On my last day surveying the harbour I buy an egg tart. The baker slips in a second. “For your sister.”\n\nEveryone here knows Kit went missing nine years ago.\n\nThen a voice comes up through the bottom of my boat. “Wai. Save me the burnt one.”'
      ],
      find: [
        'My sounder times a pulse down and back. Eight metres of water. Then a second bottom at eleven. I trace its edge. The ferry steps they buried under the road are still there.'
      ],
      question: 'Eleven sheets to finish by dawn. Whoever holds six can rebuild the whole chart. Who gets the first sheet, voice and all?',
      choices: [
        open('Call the survey fleet', 'Give every boat Kit’s position and the sound of her voice.',
          'A dozen skippers answer. One heard Kit this morning in a dry dock. I wrap her tart in the paper bag.'),
        seal('Call Samir alone', 'Put the sheet in our family case. Keep the radio clear.',
          'Samir knows that voice. “Come to the dock. Bring a towel.” In thirty years he’s never asked me to bring a towel.')
      ],
      memories: [
        '“I burnt a whole tray for Kit’s birthday. She paid for the lot, including the two I hid for myself.” — The baker',
        '“When Kit qualified, her father stood on this pier calling out the minutes she was late. He was crying.” — The bellman'
      ]
    },
    {
      title: 'The dry run', place: 'Hung Hom dry dock', time: '09:20',
      intro: [
        'Half the fleet has come to watch. A welder kills his torch. Where his sparks fall, little rings spread across dry concrete.\n\n“Show them a bar check,” Samir says. “Give them something ordinary to look at.”',
        'Samir takes my towel and wipes the concrete dry. A pair of wet footprints reforms under our noses. Bare feet. A child’s.\n\n“Before we say the word ghost,” he says, “let’s check your sounder.”'
      ],
      find: [
        'We hang a steel bar at a known depth beside the dock. My sounder reads it exactly. Then twenty-four more returns step from the water onto the dock. The crowd parts to let them through.',
        'The sounder picks up our steel test bar at precisely two metres. Below it, twenty-four sets of feet. One pair stops beside Samir. He takes his glasses off to look.'
      ],
      question: 'The date on the returns is the day Kit sailed away. Her last trip was officially empty. Who counts the passengers?',
      choices: [
        open('Post the count', 'Invite the dockworkers to identify the twenty-four.',
          'A retired fitter taps the smallest print. “My granddaughter. She came back from that trip speaking a language none of us knew.” He points east to the tide house.'),
        seal('Keep the impressions', 'Let Samir compare the prints with his own family records.',
          'Samir fits his thumb into the smallest heel. “My niece came home from Kit’s ferry asking for a different mother.” He still has her ticket. A tide reading is pencilled on the back.')
      ],
      memories: [
        '“I took my fee for those hotel uniforms in swimming lessons. My boy became a diver.” — The seamstress',
        '“Kit tied my shoes on the dock. I made her start again. Two loops the same size.” — The youngest passenger'
      ]
    },
    {
      title: 'A fixed zero', place: 'Quarry Bay tide house', time: '10:45',
      intro: [
        'Six families wait beside the brass float. Each has brought something a passenger brought home. A school tie. A novel by a woman who died at twelve. A wedding photograph with the wrong groom.',
        'The number on the ticket is a height above chart datum, the fixed zero we use for depths. On the recorder drum I find the matching tide. Someone has sewn the paper together with blue thread.'
      ],
      find: [
        'I reduce both sets of depths to the same zero. The old steps still stand. In the photo the groom has my father’s ears. His bride is Mei, keeper of the chart archive.',
        'Both traces use the same zero. They part the minute Kit sailed. A loose stitch catches my sleeve. Under the paper is a wedding photograph of my father and Mei. My mother took it.'
      ],
      question: 'Mei was our neighbour for forty years. I used to deliver her soup. How do I ask about the photograph?',
      choices: [
        open('Ask in the open', 'Put the photograph on the record with the readings.',
          'Mei calls in under a minute. “That was a perfectly good dress, Wai. You could at least have scanned it in colour.” She opens the archive to the families.'),
        seal('Take it to Mei', 'Seal the photograph and let her tell the story in private.',
          '“Bring it upstairs,” Mei says. “And buy some oranges. Your father always peeled an orange when he needed time to think.”')
      ],
      memories: [
        '“They say I came home speaking French. I was asking for my grandfather. He understood.” — The fitter’s granddaughter',
        '“I packed my slippers. You can travel quite a way in slippers if you’ve had the soles done.” — The dredge master’s father'
      ]
    },
    {
      title: 'The other widow', place: 'Central chart archive', time: '12:15',
      intro: [
        'Mei lays two charts on the long table. “In one harbour I married a man who loved me. In this one I went to sea.”\n\nA relative asks which she regrets.\n\n“Today? The lunch I’m missing.”',
        'Mei pins the peel flat with a pair of dividers. “That summer your mother took the scholarship in Milan. They parted kindly. I married your father.”\n\n“And Kit and I?”\n\n“Grown up and still living upstairs. Same as ever.”'
      ],
      find: [
        'Tallow in the hollow of a lead weight brings up samples from the bottom. Two casts here. Harbour mud and kitchen tile. Below the slips are two missing person reports. Each sister reported the other.',
        'I unfold a lead-line log. At the same spot, one cast brought up mud, another a chip of our kitchen floor. In the margin Kit has written the date I disappeared. Nine years ago today.'
      ],
      question: 'Mei says the old waterfront leads to lives we passed up. She offers me the original soundings. Whose hands will they be in?',
      choices: [
        open('Open the reading room', 'Let the families search for their own roads home.',
          'The families find an unbroken stretch of old shore under the runway. My phone fills with pictures of people I almost knew.'),
        seal('Borrow the ledger', 'Follow Kit’s own pencil marks without an audience.',
          'Under the blotter is a sentence in Kit’s hand. “If you ever lose me, try the end of the runway. You always wanted to fly.”')
      ],
      memories: [
        '“That novel in my bag took her forty years to write. Here she died before she could finish school.” — The librarian',
        '“The first Mrs Lin took the wedding photograph. See the small woman in the mirror, waving with her free hand?” — The photographer'
      ]
    },
    {
      title: 'Rain on both sides', place: 'Kai Tak seawall', time: '14:40',
      intro: [
        'Dozens of umbrellas crowd the sea wall. Someone has chalked a door on the concrete. Through it I can smell hot dust and jet fuel.\n\n“Rain puts fresh water on top of salt,” I tell them. “Sound can bend. Give me a minute.”',
        'At the runway tip I lower a probe through the skin of fresh rainwater. A sharp change in sound speed could bend the beams and put a whole street in the wrong place.\n\nI would be so grateful for an ordinary mistake.'
      ],
      find: [
        'I correct for every layer. The door stays put. A hand pushes a paper bag through the chalk. Inside is half a burnt egg tart. A fresh semicircle of teeth marks.',
        'With the sound speed profile corrected, an arrivals hall comes into focus. Kit stands at the barrier, older now. She holds up a paper bag. Mine is suddenly half as heavy.'
      ],
      question: '“You’ve found our gangway,” Kit says. “Your new chart will close it at first light.” The opening is already shrinking.',
      choices: [
        open('Mark the opening', 'Float a public buoy. Anyone can follow its signal.',
          'The buoy rings once. Twenty-four voices come over the open channel, all asking for a passage out. Samir swings the pilot launch alongside.'),
        seal('Carry the bearing', 'Keep the way in on the family chart. Send Samir ahead.',
          'Samir drops over the side with a line. It comes back tied to a ferry rail, nine years of green paint flaking off the knot.')
      ],
      memories: [
        '“At the old airport Kit and I guessed who would meet each stranger. Once nobody came. Kit paid the taxi fare.” — The porter',
        '“I held that seat to Lisbon for Wai until the very last minute. I’ve held it every Monday since.” — The travel agent'
      ]
    },
    {
      title: 'The night excursion', place: 'Mid-harbour', time: '17:35',
      intro: [
        'The launch rides a wash of voices. Kit hired out her ferry for a single night. Twenty-four fares. Each passenger went to see the life they might have led.\n\n“Somebody,” Kit says, “shortened my night to eleven minutes.”',
        'We clip a hydrophone to the line. I hear cutlery, a radio, Kit biting a thread with her teeth.\n\n“I took twenty-four people over for supper in their other lives. Eleven minutes later the gangway shut. We’ve been working our way back for nine years.”'
      ],
      find: [
        'Two fans of sonar overlap. I hear each passenger twice. Those who came home left a living part of themselves behind. Kit stayed to look after the other twenty-four.',
        'The overlapping strips show two supper tables, each with twenty-four places. Each passenger went home. Each stayed too. Kit has spent nine years keeping the second table fed.'
      ],
      question: 'A passenger’s voice in every pearl. With twelve, they can call a vote on the crossing. Who should hold the recordings?',
      choices: [
        open('Give them the channel', 'Let the other table speak to the city.',
          'An old man asks to hear a particular tram bell. Someone runs uphill with a phone. Then a child asks me why my kitchen light is on.'),
        seal('Listen below deck', 'Protect the passengers from curious listeners.',
          'A woman asks me to switch off the stove in our old flat. “You always leave it on, Wai.” I know the particular fatigue in my mother’s voice.')
      ],
      memories: [
        '“A boy ordered a table of desserts. He ate the red bean soup and slept through the rest.” — The cook',
        '“I took the trip to hear my old quartet play. I turned pages for the pianist and was very happy.” — The violinist'
      ]
    },
    {
      title: 'The high-water mark', place: 'North Point market', time: '19:10',
      intro: [
        'The flat above the market has been empty for years. Tonight I hear our mother arguing with the television. Downstairs the fishmonger remembers her funeral as well as I do.\n\nI take the stairs two at a time.',
        'I turn the gas off. Mother places a bowl on the other side of the kitchen window, eight storeys above the market.\n\n“Your sister said you’d come.”\n\nFor a minute I am fifty-four and perfectly willing to be told to wash my hands.'
      ],
      find: [
        'I run a level from the brass survey mark into the kitchen. The sill is at the height of Kit’s upper deck. Mother slips a ticket underneath. My name. Seat twenty-five. Paid in full.',
        'A brass bench mark ties the old pier to this floor. At the exact height of the upper deck I find a ticket in the grout. Seat twenty-five. Kit bought it for me.'
      ],
      question: 'Kit faked an empty voyage to slip away unseen. “You gave up Lisbon to nurse Mum. I wanted you to see the life you turned down.”',
      choices: [
        open('Log Kit’s confession', 'Let the families know why their voyage was hidden.',
          'Mother gives me a long look. “She lied for you. I’m glad one of you has finally stopped.” The window fills with black rain.'),
        seal('Keep her confidence', 'Lock the ticket and confession away with our family papers.',
          '“You two,” Mother says. “Always carrying each other’s bags. Neither of you ever gets on the train.” Lightning turns the kitchen white.')
      ],
      memories: [
        '“Wai would stir her mother’s tea forever. The old lady pulled a face at me to say we’d be here all night.” — The district nurse',
        '“We had a rubber stamp for late passengers. Kit wore the word LATE on her wrist the day she qualified.” — The ticket clerk'
      ]
    },
    {
      title: 'A bucket of light', place: 'Western anchorage', time: '21:05',
      intro: [
        'The confession brings a call from a dredge master. His father was passenger six.\n\n“I think I’ve just picked up his front room.”\n\nOver the water a grab swings through the storm. A pendant lamp, still lit, hangs from its teeth.',
        'Only Samir knows where to find me. He is on a dredger, shouting over the storm. “Your second bottom is coming up in the bucket. And Wai, something’s on fire.”\n\nHe turns his camera. A hanging lamp burns underwater.'
      ],
      find: [
        'I strip the vessel’s rise and fall out of the readings. The floor beneath the lamp is still rising. Every sounding we add is pulling the two shores closer. A ferry is caught between them.',
        'The heave sensor accounts for the deck pitching. It cannot account for a ceiling climbing through the hull. There’s a ferry under the dredger. I can see Kit on the bridge.'
      ],
      question: 'We have one clear line to tow the ferry free. The skippers need its position, or I can take the line across myself.',
      choices: [
        open('Call in the tugs', 'Broadcast the hidden channel and mount a rescue.',
          'Three tugs lean into their lines. The ferry breaks clear in a shower of crockery. Every light on the Kowloon shore goes out.'),
        seal('Take the line across', 'Run the launch along our private bearing in the storm.',
          'Samir catches my line on the first throw. The launch loses a rail. Kit clears the grab by the width of a hand. Then Kowloon goes dark.')
      ],
      memories: [
        '“My wife chose that pendant lamp. We moved nine times and she insisted I hang it in the hall every time.” — The electrician',
        '“My son brought me a toy boat to mend. I have to give it back to him before he’s too old for it.” — The tug captain'
      ]
    },
    {
      title: 'The lower city', place: 'Kowloon Public Pier', time: '22:30',
      intro: [
        'People bring candles down to thank the tug crews. Their flames reflect in shop windows below the pier. A barber is sweeping up. A schoolgirl is bent over her sums.\n\nThe power has gone somewhere useful.',
        'We limp into the dark with a bent rail and a crowd waiting. A little girl lowers a candle in a jar. Six feet down a waiter takes it from her and puts it on a table.'
      ],
      find: [
        'Samir reads the tide staff by candlelight. The water here is dropping as fast as the lower city fills. If we let the two harbours meet uncontrolled, one of them will drown.',
        'I kneel to read the tide staff. Below me a waiter kneels to do the same. My water is falling. His is rising, centimetre for centimetre. We’re flooding his city.'
      ],
      question: 'My survey software keeps one sea floor and discards the weaker return. Nine years ago it closed the gangway. At dawn it will do it again.',
      choices: [
        open('Show them my error', 'Put my name on the warning and open both charts.',
          'Nobody shouts. They pass the candles hand to hand, marking a safe approach. Out of the fog comes the bell of my sister’s ferry.'),
        seal('Patch it quietly', 'Keep the fault in our log. Buy time for a private rescue.',
          'I pause the filter with my old override. The waiter waves. Behind him a ferry edges out of the fog. Its bell rings twice for tea.')
      ],
      memories: [
        '“The girl sent me a candle in a jar. I put a sugar rose in it for the journey back.” — The waiter',
        '“My brother comes in twice a week to have his head shaved. He’s bald. We do the racing page together.” — The barber'
      ]
    },
    {
      title: 'Seat twenty-five', place: 'The night ferry', time: '00:05',
      intro: [
        'Kit comes down the gangway in a line of candlelight. I have rehearsed this meeting in three languages. I say, “You cut your hair.”\n\nShe puts both hands on my face. “You didn’t.”',
        'The ferry rubs against the pier. Kit opens the crew gate just wide enough for me.\n\n“Where’s my tart?”\n\nI hand over the bag. She breaks what’s left precisely in half. That is when I begin to cry.'
      ],
      find: [
        'A crossline cuts straight across our earlier tracks. At the intersection I see myself boarding nine years ago. I took seat twenty-five. Kit stood on the pier and watched me go.',
        'We run a check across the survey lines. At the crossing a younger me walks through my body, ticket in hand. On her pier Kit is the one waving goodbye.'
      ],
      question: '“We each waited nine years for the other,” Kit says. The woman in my seat is still aboard, opening a letter from Lisbon. She asks me for a stamp.',
      choices: [
        open('Introduce us on deck', 'Let everyone meet the woman who took my place.',
          'She addresses the envelope to us both. “I took the job. I still had bad Tuesdays.” She has my laugh. The passengers are polite enough to look away.'),
        seal('Read the letter alone', 'Sit with her in the wheelhouse. Keep her life her own.',
          'It’s a resignation letter. She would like to come home and teach. “I missed the market,” she says. Imagine building a whole life to find that out.')
      ],
      memories: [
        '“Kit made us iron the fronts of our shirts first. The backs would be wet in ten minutes anyway.” — The apprentice',
        '“I learnt to play mahjong badly so my father could have the pleasure of teaching me again.” — The bookkeeper'
      ]
    },
    {
      title: 'The first transmission', place: 'Survey control', time: '03:40',
      intro: [
        'We wade into the control room, both Wais, one on each side of the glass. Mei has saved the rejected soundings. She puts the oldest one on the loudspeaker.\n\nIt’s my voice giving Kit permission to sail.',
        'The water reaches the bottom drawer of my desk. Inside is an old drive containing every point my filter rejected. Samir dries the plug in his shirt.\n\nMy own voice fills the room. “Kit, take them out. I’ll keep the way open.”'
      ],
      find: [
        'The recording carries tomorrow’s tide prediction and the clink of Mei’s broken bangle. She broke it a minute ago. The signal that launched the excursion nine years ago is leaving this room now.',
        'Behind my words is the sound of Samir wringing out his shirt. I watch him do it. The hydrophone is sending tonight’s sounds back through the old shore. Nine years ago Kit heard the order I’m about to give.'
      ],
      question: 'The eleventh sheet completes the survey. Six public sheets give the city control of the crossing. Six private sheets put it in our hands.',
      choices: [
        open('Send the final sheet', 'Give the pier committee a copy and a voice in the harbour.',
          'Mei opens a line to the pier. All along the waterfront people unfold charts on their knees. Kit turns the ferry east.'),
        seal('Sign the family copy', 'Place the last soundings in Kit’s chart case.',
          'Kit gives me her spare key. The case smells of wet leather and the peppermint sweets she used to slip me in church. We turn east.')
      ],
      memories: [
        '“Mei kept those files because she liked the shapes they made. Even a mistake deserves a good drawer, she said.” — The technician',
        '“My wife waits on the pier with a cushion. She knows I can’t sit on stone since I broke my hip.” — The schoolteacher'
      ]
    },
    {
      title: 'The least depth', place: 'Lei Yue Mun', time: '05:44',
      intro: [
        'At the narrowest water the committee reads out the least depth on each chart. Enough for one last crossing. I hear my younger self on the radio asking if she should stop her sister.\n\n“Kit, take them out,” I say. “I’ll keep the way open.”',
        'Kit runs a finger over the shallowest point on each track. “Just enough water, little sister.”\n\nThe radio crackles. It’s the morning she vanished, calling for orders. I know the words now. “Kit, take them out. I’ll keep the way open.”'
      ],
      find: [
        'The sunrise lays two gold paths across the channel. I can give the ferry one clean passage and let the shores drift apart. Or fix a crossing here for as long as anyone will tend it.',
        'I lay the last track through the shallows. A passage out will part the shores forever. A permanent berth will bind them together. Somebody will have to stay and keep watch.'
      ],
      question: '“Did you ever go to Lisbon?” Kit asks. I tell her I bought a ticket for Monday. She smiles. “Then make your tide.”',
      choices: [
        decide('Release the ferry', 'Make one last crossing. Let the two shores part for good.',
          'I cast off the stern line. For nine years I have been rehearsing how to hold on to it.'),
        decide('Anchor the passage', 'Bind the shores at the narrows. Keep a crossing open.',
          'I pin both shores to the same zero. The anchor runs out. The last few links go so slowly I can count them.')
      ],
      memories: [
        '“Old Mr Lin asked me which part of the ship I was prepared to lose. That’s how I learnt to report the least depth.” — The deckhand',
        '“Kit never liked burnt pastry. She took that one because Wai hated it. Imagine neither of them knowing.” — The tea lady'
      ]
    }
  ];

  const endings = [
    {
      title: 'The unclaimed',
      text: 'The committee calls the roll. There are too few recorded witnesses for a vote. Everyone with the same name must return as a single person.\n\nThe other Wai takes my hand. We step off the ferry together. Halfway up the stairs there is only one set of wet footprints.\n\nI remember every street in Lisbon. On Monday I fly there for the first time.',
      clue: 'Release · Public chart · Under 12 pearls'
    },
    {
      title: 'A fleet of one’s own',
      text: 'The witnesses win a vote. They ask for twenty-four boats. We have one.\n\nA boy on the pier folds his chart and puts it on the water. A full-sized bow rises in the lower city. For an hour we fold ferries out of every map we own. Each passenger chooses a shore.\n\nKit takes the last boat. A month later she walks into my class in Lisbon and sits in the back row.',
      clue: 'Release · Public chart · 12 or more pearls'
    },
    {
      title: 'A good distance',
      text: 'There’s no quorum. The last voyage is ours to give. Kit asks for it.\n\n“My little sister needs a ride home,” she says. Through the glass I see the other Wai. She’s still holding her letter.\n\nI let Kit go back to her. When the two shores part I am standing in sunshine with half a tart in my hand. For the first time in nine years I know where my sister is.',
      clue: 'Release · Private chart · Under 12 pearls'
    },
    {
      title: 'Tuesday morning',
      text: 'The passengers vote to stay in the lives they built. They ask us to take the empty ferry home.\n\nOn Tuesday, in a rented kitchen in Lisbon, Kit lets the kettle boil dry. We have our first proper row in nine years. She goes out and comes back with a new kettle, a newspaper and two little custard tarts.\n\nWe eat them standing up. We have the whole day.',
      clue: 'Release · Private chart · 12 or more pearls'
    },
    {
      title: 'The customs house',
      text: 'The committee gets its permanent crossing. Without a passenger vote it writes its own terms. One door in the new sea wall. One visit per person. No return.\n\nI take a job at the door. The first applicant is my mother, carrying a polished leather suitcase. In the space marked purpose of travel she has written “Milan”.\n\nI stamp her papers. She kisses my forehead on the way through.',
      clue: 'Anchor · Public chart · Under 12 pearls'
    },
    {
      title: 'Two rents, one moon',
      text: 'The passengers vote to open the crossing to everyone. They take turns keeping the two tides level.\n\nAt low water you can walk through the market to the old shops, ankle deep in warm light. The barber charges double to cut the same man’s hair twice.\n\nKit and I open a small school of navigation above him. Our first lesson is how to tell two equally true charts apart.',
      clue: 'Anchor · Public chart · 12 or more pearls'
    },
    {
      title: 'Night watch',
      text: 'We own the passage. Too few voices for a relief crew. Somebody has to run a line each night to keep the lower city dry.\n\nI give Kit my ticket to Lisbon. I take the wheel.\n\nNine years into my watch I hear a young woman buying an egg tart on the pier. I lean close to the microphone. After all this time I sound exactly like my sister.',
      clue: 'Anchor · Private chart · Under 12 pearls'
    },
    {
      title: 'Port to port',
      text: 'The passengers offer us a bargain. They’ll crew the crossing if we keep it off every public chart. Two ferries, twelve hands apiece. Kit takes one. I take the other.\n\nEach dawn we pass close enough to exchange a newspaper, a bag of oranges, occasionally a passenger who has changed her mind.\n\nThis morning, for the first time, I ask Kit to stop. I have a suitcase on the bridge.',
      clue: 'Anchor · Private chart · 12 or more pearls'
    }
  ];

  function ending(choices, pearls) {
    const publicSheets = choices.slice(0,11).filter(value => value === 0).length;
    return choices[11] * 4 + (publicSheets >= 6 ? 0 : 2) + (pearls >= 12 ? 1 : 0);
  }
  return {chapters, cast, endings, ending};
});
