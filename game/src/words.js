// The word list KEYSTONE plays with: common English words of 3 to 6 letters, written for this
// game. Every round is built from these words, and a letter-pick only scores when the word it
// completes is in this list.

export const WORDS = [
  // 3 letters
  'ace', 'act', 'add', 'age', 'ago', 'aid', 'aim', 'air', 'ale', 'all', 'amp', 'and', 'ant',
  'ape', 'apt', 'arc', 'are', 'arm', 'art', 'ash', 'ask', 'ate', 'awe', 'axe', 'bad', 'bag',
  'ban', 'bar', 'bat', 'bay', 'bed', 'bee', 'beg', 'bet', 'bid', 'big', 'bin', 'bit', 'bow',
  'box', 'boy', 'bud', 'bug', 'bun', 'bus', 'but', 'buy', 'cab', 'can', 'cap', 'car', 'cat',
  'cod', 'cog', 'con', 'cop', 'cow', 'coy', 'cry', 'cub', 'cue', 'cup', 'cut', 'dab', 'dad',
  'dam', 'day', 'den', 'dew', 'did', 'die', 'dig', 'dim', 'dip', 'dog', 'dot', 'dry', 'dub',
  'due', 'dug', 'ear', 'eat', 'ebb', 'eel', 'egg', 'ego', 'elk', 'elm', 'end', 'era', 'eve',
  'eye', 'fan', 'far', 'fat', 'fed', 'fee', 'few', 'fig', 'fin', 'fir', 'fit', 'fix', 'flu',
  'fly', 'fog', 'for', 'fox', 'fun', 'fur', 'gag', 'gal', 'gap', 'gas', 'gem', 'get', 'gig',
  'gin', 'gob', 'god', 'got', 'gum', 'gun', 'gut', 'guy', 'gym', 'ham', 'has', 'hat', 'hay',
  'hen', 'her', 'hey', 'hid', 'him', 'hip', 'his', 'hit', 'hog', 'hop', 'hot', 'how', 'hub',
  'hue', 'hug', 'hum', 'hut', 'ice', 'ill', 'ink', 'inn', 'ion', 'its', 'jam', 'jar', 'jaw',
  'jet', 'job', 'jog', 'joy', 'jug', 'jut', 'keg', 'ken', 'key', 'kid', 'kin', 'kit', 'lab',
  'lad', 'lag', 'lam', 'lap', 'law', 'lay', 'leg', 'let', 'lid', 'lie', 'lip', 'lit', 'log',
  'lot', 'low', 'mad', 'man', 'map', 'mar', 'mat', 'may', 'men', 'met', 'mix', 'mob', 'mom',
  'mop', 'mud', 'mug', 'mum', 'nap', 'net', 'new', 'nil', 'nod', 'nor', 'not', 'now', 'nut',
  'oak', 'oar', 'oat', 'odd', 'off', 'oil', 'old', 'one', 'opt', 'orb', 'ore', 'our', 'out',
  'owl', 'own', 'pad', 'pal', 'pan', 'par', 'pat', 'paw', 'pay', 'pea', 'peg', 'pen', 'per',
  'pet', 'pie', 'pig', 'pin', 'pit', 'ply', 'pod', 'pop', 'pot', 'pry', 'pub', 'pun', 'pup',
  'put', 'rag', 'ram', 'ran', 'rap', 'rat', 'raw', 'ray', 'red', 'rib', 'rid', 'rig', 'rim',
  'rip', 'rob', 'rod', 'rot', 'row', 'rub', 'rug', 'rum', 'run', 'rut', 'sad', 'sag', 'sap',
  'sat', 'saw', 'say', 'sea', 'see', 'set', 'sew', 'she', 'shy', 'sip', 'sir', 'sit', 'six',
  'ski', 'sky', 'sob', 'sod', 'son', 'sow', 'soy', 'spa', 'spy', 'sty', 'sub', 'sue', 'sum',
  'sun', 'tab', 'tag', 'tan', 'tap', 'tar', 'tea', 'ten', 'the', 'tie', 'tin', 'tip', 'toe',
  'ton', 'top', 'tow', 'toy', 'try', 'tub', 'tug', 'two', 'use', 'van', 'vat', 'vet', 'via',
  'vow', 'war', 'was', 'wax', 'way', 'web', 'wed', 'wet', 'who', 'why', 'wig', 'win', 'wit',
  'wok', 'won', 'yak', 'yam', 'yap', 'yaw', 'yes', 'yet', 'you', 'zip', 'zoo', 'owe', 'pep',
  'sly', 'sec', 'sin', 'too',
  // 4 letters
  'able', 'acid', 'acre', 'aged', 'also', 'area', 'army', 'away', 'baby', 'back', 'bake', 'ball', 'band',
  'bank', 'bare', 'bark', 'barn', 'base', 'bath', 'beam', 'bean', 'bear', 'beat', 'beef', 'been', 'beer',
  'bell', 'belt', 'bend', 'best', 'bike', 'bill', 'bird', 'bite', 'blow', 'blue', 'boat', 'body', 'boil',
  'bold', 'bolt', 'bomb', 'bond', 'bone', 'book', 'boom', 'boot', 'born', 'boss', 'both', 'bowl', 'bulk',
  'bull', 'bump', 'burn', 'bush', 'busy', 'cafe', 'cage', 'cake', 'calf', 'call', 'calm', 'came', 'camp',
  'cane', 'cape', 'care', 'cart', 'case', 'cash', 'cast', 'cave', 'cell', 'chap', 'char', 'chat', 'chef',
  'chew', 'chin', 'chip', 'chop', 'cite', 'city', 'clad', 'clam', 'clan', 'clap', 'claw', 'clay', 'clip',
  'club', 'clue', 'coal', 'coat', 'code', 'coil', 'coin', 'cold', 'colt', 'comb', 'come', 'cone', 'cook',
  'cool', 'cope', 'copy', 'cord', 'core', 'cork', 'corn', 'cost', 'cozy', 'crab', 'crew', 'crib', 'crop',
  'crow', 'cube', 'cult', 'curb', 'cure', 'curl', 'cute', 'dare', 'dark', 'dart', 'dash', 'data', 'date',
  'dawn', 'dead', 'deal', 'dear', 'debt', 'deck', 'deed', 'deep', 'deer', 'demo', 'dent', 'deny', 'desk',
  'dial', 'dice', 'died', 'diet', 'dime', 'dine', 'ding', 'dirt', 'dish', 'dive', 'dock', 'does', 'doll',
  'dome', 'done', 'doom', 'door', 'dose', 'dove', 'down', 'doze', 'drag', 'draw', 'drew', 'drip', 'drop',
  'drum', 'duck', 'dude', 'dull', 'dump', 'dust', 'duty', 'each', 'earl', 'earn', 'ease', 'east', 'easy',
  'echo', 'edge', 'edit', 'else', 'emit', 'envy', 'epic', 'even', 'ever', 'evil', 'exam', 'exit', 'face',
  'fact', 'fade', 'fail', 'fair', 'fall', 'fame', 'fang', 'fare', 'farm', 'fast', 'fate', 'fear', 'feat',
  'feed', 'feel', 'feet', 'fell', 'felt', 'fend', 'fern', 'file', 'fill', 'film', 'find', 'fine', 'fire',
  'firm', 'fish', 'fist', 'five', 'flag', 'flap', 'flat', 'flaw', 'flea', 'flee', 'flex', 'flip', 'flow',
  'foam', 'foil', 'fold', 'folk', 'fond', 'font', 'food', 'fool', 'foot', 'ford', 'fore', 'fork', 'form',
  'fort', 'foul', 'four', 'fowl', 'free', 'frog', 'from', 'fuel', 'full', 'fund', 'funk', 'gain', 'gala',
  'game', 'garb', 'gate', 'gave', 'gear', 'gene', 'gift', 'girl', 'give', 'glad', 'glee', 'glen', 'glow',
  'glue', 'goal', 'goat', 'goes', 'gold', 'golf', 'gone', 'good', 'gore', 'gown', 'grab', 'gram', 'gran',
  'gray', 'grid', 'grin', 'grip', 'grit', 'grub', 'gulp', 'gush', 'gust', 'hail', 'hair', 'half', 'hall',
  'halt', 'hand', 'hang', 'hard', 'harm', 'harp', 'hash', 'hate', 'haul', 'have', 'hawk', 'haze', 'head',
  'heal', 'heap', 'hear', 'heat', 'heel', 'held', 'hell', 'helm', 'help', 'herb', 'herd', 'here', 'hero',
  'hide', 'high', 'hill', 'hint', 'hire', 'hiss', 'hive', 'hoax', 'hold', 'hole', 'holy', 'home', 'hone',
  'hood', 'hook', 'hope', 'horn', 'hose', 'host', 'hour', 'howl', 'huge', 'hull', 'hump', 'hung', 'hunt',
  'hurl', 'hurt', 'hush', 'hype', 'icon', 'idea', 'idle', 'inch', 'into', 'iron', 'isle', 'itch', 'item',
  'jail', 'jazz', 'jeep', 'jerk', 'join', 'joke', 'jolt', 'jump', 'june', 'junk', 'jury', 'just', 'keen',
  'keep', 'kept', 'kick', 'kill', 'kind', 'king', 'kiss', 'kite', 'knee', 'knew', 'knit', 'knob', 'knot',
  'know', 'lace', 'lack', 'lady', 'lake', 'lamb', 'lamp', 'land', 'lane', 'lark', 'lash', 'last', 'late',
  'lawn', 'lazy', 'lead', 'leaf', 'leak', 'lean', 'leap', 'lend', 'lens', 'less', 'liar', 'life', 'lift',
  'like', 'limb', 'lime', 'line', 'link', 'lion', 'list', 'live', 'load', 'loaf', 'loan', 'lock', 'lone',
  'long', 'look', 'loom', 'loop', 'loot', 'lord', 'lore', 'lose', 'loss', 'lost', 'loud', 'love', 'luck',
  'lung', 'lure', 'lush', 'made', 'mage', 'mail', 'main', 'make', 'male', 'mall', 'malt', 'mane', 'many',
  'mare', 'mark', 'mars', 'mash', 'mask', 'mass', 'mast', 'mate', 'math', 'meal', 'mean', 'meat', 'meet',
  'melt', 'mend', 'menu', 'mere', 'mesh', 'mess', 'mice', 'mick', 'mile', 'milk', 'mill', 'mime', 'mind',
  'mine', 'mint', 'miss', 'mist', 'moan', 'mode', 'mold', 'mole', 'monk', 'mood', 'moon', 'moor', 'more',
  'morn', 'moss', 'most', 'moth', 'move', 'much', 'mule', 'mull', 'muse', 'mush', 'must', 'mute', 'mutt',
  'myth', 'nail', 'name', 'navy', 'near', 'neat', 'neck', 'need', 'nerd', 'nest', 'news', 'next', 'nice',
  'nick', 'nine', 'noel', 'none', 'noon', 'norm', 'nose', 'note', 'noun', 'null', 'numb', 'oath', 'oboe',
  'ooze', 'open', 'oral', 'ours', 'oval', 'oven', 'over', 'pace', 'pack', 'pact', 'page', 'paid', 'pain',
  'pair', 'pale', 'palm', 'pane', 'pang', 'park', 'part', 'pass', 'past', 'path', 'peak', 'pear', 'perk',
  'pick', 'pile', 'pine', 'ping', 'pink', 'pint', 'pipe', 'pity', 'plan', 'play', 'plea', 'plod', 'plot',
  'plow', 'ploy', 'plug', 'plum', 'plus', 'poem', 'poet', 'poke', 'pole', 'poll', 'pond', 'pool', 'poor',
  'pore', 'pork', 'port', 'pose', 'post', 'pour', 'pout', 'pray', 'prep', 'prey', 'prop', 'puff', 'pull',
  'pulp', 'pump', 'pure', 'purr', 'push', 'putt', 'quad', 'quit', 'quiz', 'race', 'rack', 'rage', 'raid',
  'rail', 'rain', 'ramp', 'rang', 'rank', 'rant', 'rare', 'rate', 'read', 'real', 'reap', 'rear', 'reed',
  'reef', 'reel', 'rein', 'rent', 'rest', 'rice', 'rich', 'ride', 'ring', 'riot', 'ripe', 'rise', 'risk',
  'road', 'roam', 'roar', 'robe', 'rock', 'rode', 'role', 'roll', 'roof', 'rook', 'room', 'root', 'rope',
  'rose', 'rude', 'ruin', 'rule', 'rung', 'runt', 'rush', 'rust', 'safe', 'saga', 'sage', 'sail', 'sale',
  'salt', 'same', 'sand', 'sane', 'sang', 'sash', 'save', 'scan', 'scar', 'seal', 'seam', 'seat', 'sect',
  'seed', 'seek', 'seem', 'seen', 'seep', 'seer', 'self', 'sell', 'send', 'sent', 'shed', 'ship', 'shoe',
  'shop', 'shot', 'show', 'shut', 'sick', 'side', 'sigh', 'sign', 'silk', 'sing', 'sink', 'site', 'size',
  'skid', 'skin', 'skip', 'slab', 'slam', 'slap', 'sled', 'slim', 'slip', 'slow', 'slug', 'snap', 'snow',
  'soak', 'soap', 'sock', 'soft', 'soil', 'sold', 'sole', 'solo', 'some', 'song', 'soon', 'sore', 'sort',
  'soul', 'soup', 'sour', 'span', 'spin', 'spit', 'spot', 'spur', 'star', 'stay', 'stem', 'step', 'stir',
  'stop', 'such', 'suck', 'suit', 'sure', 'surf', 'swam', 'swap', 'swim', 'tail', 'take', 'tale', 'talk',
  'tall', 'tank', 'tape', 'task', 'team', 'tear', 'tech', 'tell', 'tend', 'tent', 'term', 'test', 'text',
  'than', 'that', 'them', 'then', 'thin', 'thus', 'tick', 'tide', 'tile', 'till', 'time', 'tiny', 'tire',
  'toad', 'told', 'toll', 'tone', 'took', 'tool', 'tour', 'town', 'trap', 'tree', 'trip', 'true', 'tube',
  'tuck', 'turn', 'twig', 'twin', 'type', 'ugly', 'unit', 'upon', 'urge', 'used', 'vain', 'vary', 'vast',
  'veil', 'vent', 'verb', 'very', 'view', 'vine', 'vote', 'wage', 'wait', 'wake', 'walk', 'wall', 'wand',
  'want', 'ward', 'warm', 'warn', 'wash', 'wave', 'weak', 'wear', 'week', 'weep', 'well', 'west', 'what',
  'when', 'whip', 'whom', 'wide', 'wife', 'wild', 'will', 'wind', 'wine', 'wing', 'wink', 'wipe', 'wire',
  'wise', 'wish', 'with', 'wolf', 'wood', 'wool', 'word', 'work', 'wrap', 'yard', 'year', 'yell', 'your',
  'zero', 'zone', 'atom', 'aunt', 'axis', 'bury', 'drug', 'grew', 'grow', 'mild', 'once', 'only', 'onto',
  'rely',
  // 5 letters
  'shade', 'sheep', 'sheer', 'sheet', 'shelf', 'shell', 'shift', 'shine', 'shirt', 'shock', 'shook', 'shoot', 'shore',
  'short', 'shown', 'sight', 'silly', 'since', 'skill', 'skirt', 'slash', 'slate', 'slave', 'sleep', 'sleet', 'slept',
  'slice', 'slide', 'slope', 'small', 'smart', 'smell', 'smile', 'smoke', 'snack', 'snail', 'snake', 'snare', 'sneak',
  'solar', 'space', 'spade', 'spare', 'spark', 'speak', 'spear', 'speed', 'spell', 'spend', 'spice', 'spill', 'spine',
  'spite', 'split', 'spoke', 'spoon', 'sport', 'spray', 'stack', 'staff', 'stage', 'stain', 'stair', 'stake', 'stale',
  'stamp', 'stand', 'stare', 'start', 'state', 'steak', 'steal', 'steam', 'steel', 'steep', 'steer', 'stern', 'stick',
  'stiff', 'still', 'sting', 'stock', 'stole', 'stone', 'stood', 'stool', 'store', 'storm', 'story', 'stove', 'straw',
  'stray', 'strip', 'stuck', 'study', 'stuff', 'style', 'sugar', 'super', 'surge', 'swarm', 'swear', 'sweat', 'sweep',
  'sweet', 'swept', 'swing', 'sword', 'sworn', 'table', 'taste', 'teach', 'tease', 'thank', 'their', 'theme', 'there',
  'these', 'thick', 'thief', 'thing', 'think', 'third', 'thorn', 'those', 'three', 'threw', 'throw', 'thumb', 'tiger',
  'tight', 'title', 'toast', 'today', 'tooth', 'topic', 'total', 'touch', 'tough', 'towel', 'tower', 'trace', 'track',
  'trade', 'trail', 'train', 'trait', 'trash', 'tread', 'treat', 'trend', 'trial', 'tribe', 'trick', 'troop', 'truck',
  'truly', 'trunk', 'trust', 'truth', 'tulip', 'tutor', 'twist', 'uncle', 'under', 'union', 'until', 'upper', 'upset',
  'urban', 'usual', 'valid', 'value', 'video', 'visit', 'vivid', 'voice', 'waist', 'waste', 'watch', 'water', 'weigh',
  'weird', 'whale', 'wheat', 'wheel', 'where', 'which', 'while', 'white', 'whole', 'whose', 'woman', 'world', 'worry',
  'worse', 'worst', 'worth', 'would', 'wound', 'wrist', 'write', 'wrong', 'yield', 'young', 'youth', 'about', 'above',
  'abuse', 'actor', 'acute', 'adapt', 'admit', 'adopt', 'adult', 'after', 'again', 'agent', 'agree', 'ahead', 'alarm',
  'album', 'alert', 'alike', 'alive', 'allow', 'alone', 'aloud', 'alpha', 'altar', 'among', 'ample', 'anger', 'angle',
  'angry', 'ankle', 'apart', 'apple', 'apply', 'apron', 'arena', 'argue', 'arise', 'armed', 'armor', 'aroma', 'arrow',
  'aside', 'asset', 'atlas', 'attic', 'audio', 'audit', 'avoid', 'awake', 'award', 'aware', 'awful', 'bacon', 'badge',
  'badly', 'bagel', 'baker', 'beach', 'beard', 'beast', 'begin', 'being', 'below', 'bench', 'berry', 'black', 'blade',
  'blame', 'blank', 'blast', 'blaze', 'blend', 'bless', 'blind', 'block', 'blood', 'bloom', 'blunt', 'board', 'boast',
  'bound', 'brain', 'brand', 'brave', 'bread', 'brick', 'brief', 'bring', 'broad', 'broke', 'brook', 'broom', 'brown',
  'brush', 'build', 'bunch', 'burst', 'buyer', 'cabin', 'cable', 'camel', 'canal', 'candy', 'carry', 'catch', 'cause',
  'cease', 'cedar', 'chain', 'chair', 'chalk', 'chaos', 'charm', 'chart', 'chase', 'cheap', 'cheat', 'check', 'chest',
  'chief', 'child', 'chill', 'civil', 'claim', 'class', 'clean', 'clear', 'clerk', 'click', 'climb', 'clock', 'close',
  'cloth', 'cloud', 'coach', 'coast', 'color', 'comic', 'couch', 'could', 'count', 'court', 'cover', 'crack', 'craft',
  'crash', 'crazy', 'cream', 'creek', 'crime', 'cross', 'crowd', 'crown', 'cruel', 'curve', 'cycle', 'daily', 'dance',
  'delay', 'devil', 'diary', 'dirty', 'doubt', 'dozen', 'dream', 'dress', 'drink', 'drive', 'eager', 'eagle', 'early',
  'earth', 'eight', 'elbow', 'elder', 'elect', 'email', 'empty', 'enemy', 'enjoy', 'enter', 'entry', 'equal', 'error',
  'essay', 'event', 'every', 'exact', 'exist', 'extra', 'faith', 'false', 'fancy', 'fault', 'fence', 'field', 'fifth',
  'fight', 'final', 'first', 'flame', 'fleet', 'float', 'flood', 'floor', 'flour', 'focus', 'force', 'forth', 'found',
  'frame', 'fresh', 'front', 'fruit', 'funny', 'ghost', 'glass', 'glory', 'glove', 'grace', 'grade', 'grain', 'grand',
  'grant', 'grape', 'graph', 'grasp', 'grass', 'great', 'green', 'greet', 'grief', 'group', 'guard', 'guess', 'guest',
  'guide', 'guilt', 'habit', 'happy', 'heart', 'heavy', 'hence', 'honor', 'horse', 'house', 'human', 'humor', 'hurry',
  'ideal', 'image', 'index', 'inner', 'input', 'issue', 'jeans', 'judge', 'juice', 'label', 'large', 'laugh', 'learn',
  'least', 'legal', 'level', 'light', 'limit', 'local', 'magic', 'major', 'march', 'marry', 'match', 'mayor', 'media',
  'might', 'minor', 'model', 'money', 'month', 'moral', 'motor', 'mount', 'mouse', 'mouth', 'movie', 'music', 'nerve',
  'never', 'night', 'noble', 'north', 'novel', 'nurse', 'occur', 'ocean', 'offer', 'often', 'order', 'organ', 'other',
  'ought', 'outer', 'owner', 'paper', 'party', 'peace', 'phone', 'photo', 'piece', 'place', 'plain', 'plane', 'plant',
  'plate', 'point', 'power', 'price', 'pride', 'prime', 'print', 'prior', 'prize', 'proud', 'prove', 'pulse', 'punch',
  'queen', 'quick', 'quiet', 'quite', 'radio', 'raise', 'range', 'reach', 'react', 'ready', 'refer', 'relax', 'reply',
  'right', 'river', 'rough', 'round', 'royal', 'scale', 'scarf', 'scare', 'scene', 'scent', 'scoop', 'scope', 'score',
  'scorn', 'scout', 'scrap', 'shake', 'shall', 'shame', 'shape', 'share', 'shark', 'sharp', 'shave', 'shawl',
  // 6 letters
  'square', 'squash', 'stitch', 'stream', 'street', 'stress', 'strict', 'strike', 'string', 'stroke', 'stroll', 'strong', 'summer',
  'supper', 'switch', 'symbol', 'system', 'target', 'taught', 'though', 'thread', 'throat', 'throne', 'tissue', 'tongue', 'travel',
  'turtle', 'useful', 'valley', 'victim', 'volume', 'wealth', 'weapon', 'winner', 'winter', 'wonder', 'amount', 'animal', 'answer',
  'around', 'arrive', 'asleep', 'aspect', 'author', 'autumn', 'ballet', 'banner', 'basket', 'battle', 'beauty', 'before', 'behalf',
  'behind', 'belief', 'beside', 'better', 'beyond', 'bitter', 'border', 'borrow', 'bother', 'bottle', 'bottom', 'bought', 'branch',
  'breath', 'breeze', 'bridge', 'bright', 'bronze', 'bubble', 'bucket', 'budget', 'bullet', 'bundle', 'burden', 'butter', 'button',
  'career', 'carpet', 'castle', 'casual', 'cattle', 'center', 'chance', 'change', 'charge', 'cheese', 'choice', 'choose', 'church',
  'circle', 'clever', 'client', 'coffee', 'collar', 'colony', 'column', 'combat', 'common', 'cookie', 'cotton', 'county', 'couple',
  'course', 'cousin', 'create', 'credit', 'crisis', 'critic', 'custom', 'damage', 'danger', 'debate', 'decade', 'decide', 'defeat',
  'defend', 'define', 'degree', 'demand', 'depend', 'desert', 'design', 'detail', 'device', 'differ', 'dinner', 'direct', 'divide',
  'doctor', 'dollar', 'domain', 'double', 'driver', 'effect', 'effort', 'either', 'enable', 'energy', 'engage', 'engine', 'enough',
  'ensure', 'entire', 'escape', 'estate', 'exceed', 'except', 'excuse', 'expect', 'expert', 'extend', 'factor', 'family', 'famous',
  'father', 'fellow', 'female', 'fierce', 'figure', 'finger', 'finish', 'flavor', 'flight', 'flower', 'follow', 'forget', 'former',
  'freeze', 'friend', 'future', 'garden', 'gather', 'gender', 'gentle', 'global', 'govern', 'ground', 'growth', 'guitar', 'handle',
  'happen', 'health', 'honest', 'ignore', 'impact', 'income', 'indeed', 'indoor', 'infant', 'inform', 'injury', 'insect', 'inside',
  'insist', 'intend', 'invent', 'invest', 'invite', 'itself', 'jacket', 'letter', 'likely', 'manage', 'manner', 'market', 'master',
  'matter', 'member', 'memory', 'mental', 'method', 'middle', 'minute', 'modern', 'moment', 'mother', 'motion', 'murder', 'muscle',
  'museum', 'mutual', 'myself', 'narrow', 'nation', 'native', 'nature', 'normal', 'notice', 'notion', 'number', 'object', 'obtain',
  'office', 'oppose', 'option', 'orange', 'origin', 'people', 'period', 'person', 'phrase', 'planet', 'player', 'please', 'plenty',
  'pocket', 'police', 'policy', 'potato', 'powder', 'praise', 'prefer', 'pretty', 'priest', 'prince', 'prison', 'profit', 'prompt',
  'proper', 'public', 'punish', 'really', 'reason', 'recent', 'recipe', 'record', 'reduce', 'reform', 'refuse', 'regard', 'region',
  'regret', 'relate', 'relief', 'remain', 'remind', 'remote', 'remove', 'repair', 'repeat', 'report', 'result', 'return', 'reveal',
  'review', 'reward', 'school', 'search', 'shield', 'smooth', 'spread', 'spring', 'toward',
];

/** The same words as a Set, for fast lookups (duplicates in the list above drop out here). */
export const WORD_SET = new Set(WORDS);

/** True when `word` (lowercase) is a word KEYSTONE knows. */
export function isWord(word) {
  return WORD_SET.has(word);
}

/** All the words that contain `letter` (uppercase), lowercased, in list order. */
export function wordsWith(letter) {
  const lower = letter.toLowerCase();
  return WORDS.filter((word) => word.includes(lower));
}

/**
 * The letter that turns `pattern` (a word with one '_' in it) into a real word, or null when
 * the pattern with that letter is not a word. `pattern` is lowercase.
 */
export function completeWith(pattern, letter) {
  const word = pattern.replace('_', letter.toLowerCase());
  return isWord(word) ? word : null;
}

/** Every letter (A-Z) that completes `pattern` into a real word. */
export function completingLetters(pattern) {
  const letters = [];
  for (let code = 65; code <= 90; code += 1) {
    const letter = String.fromCharCode(code);
    if (completeWith(pattern, letter) !== null) letters.push(letter);
  }
  return letters;
}
