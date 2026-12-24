const S=s=>s.split('|');
const DECKS={
imp:S('Jeepney:Public ride|Adobo:Ulam|Halo-halo:Panlamig|Karaoke:Gabi ng kantahan|Tsinelas:Sa paa|Library:Tahimik|Jollibee:Fast food|Exam:School stress|Beach:Summer|Balut:Street food|Cellphone:Gadget|Wedding:Celebration|Payong:Pang-ulan|Basketball:Laro|Kape:Pampagising|Simbang Gabi:December|Sari-sari store:Kapitbahay|Electric fan:Init|Thesis:Group work|Fiesta:Handaan'),
pinoyFil:S('Kalabaw|Sinigang|Payong|Guro|Tricycle|Saging|Bahay kubo|Tabo|Parol|Sampaguita|Palengke|Walis tambo|Kutsara|Bumbero|Kuneho|Pandesal|Unan|Lechon|Bangka|Salamin'),
pinoyEng:S('Airplane|Calculator|Volcano|Dentist|Umbrella|Penguin|Laptop|Hospital|Pizza|Guitar|Elevator|Rainbow|Backpack|Astronaut|Shampoo|Butterfly|Stapler|Museum|Ladder|Cactus'),
charades:S('Nagluluto ng pritong isda|Late sa klase|Sumasakay ng punong jeep|Nagse-selfie|Zumba sa plaza|Nawawalan ng signal|Umiiwas sa ipis|Nanonood ng horror|Naglalaba|Proposal sa mall|Nag-eexam na walang review|Basketball buzzer beater|Barista|Zombie|Model sa runway|Nagpapaligo ng aso|Kumakain ng sobrang anghang|Sleepwalking|Boksingero|Naghahabol ng deadline'),
bomb:S('Filipino ulam|Brand ng softdrinks|Lugar sa Pilipinas|Hayop na may apat na paa|School supply|Something sa loob ng bag|Fast food item|Prutas|Reason for being late|App sa phone|Kulay|Sport|Cartoon-free childhood game|Something cold|Trabaho|Panghimagas|Gamit sa kusina|Excuse sa group project|Bagay na bilog|Sakayan'),
hotNICE:S('What is their most underrated talent?|Ano ang comfort food nila?|What would they do with a free day?|Ano ang pinaka-sweet na ginawa nila?|What compliment would make their day?'),
hotFUNNY:S('What would be their weirdest reason for being late?|Ano ang magiging trabaho nila sa zombie apocalypse?|Which song will they sing sa videoke?|What would they panic-buy first?|Ano ang signature excuse nila?'),
hotMEAN:S('What habit of theirs is most annoying?|Sino sila sa group project: leader o ghost?|What are they bad at but confident about?|Gaano katagal bago sila mag-reply?|What would they lose first?'),
hotNASTYc:S('Ano ang pinaka-nakakahiyang tunog na nagawa nila?|What is the grossest thing they would still eat?|Ilang araw nila kayang hindi maligo?|What embarrassing search is in their history?|Ano ang itsura nila pag bagong gising?'),
hotNASTYs:S('Who would they text at 2 a.m.?|Ano ang go-to pa-cute move nila?|What is their biggest turn-off sa date?|Sino ang type nila: tahimik o makulit?|How would they flirt kapag crush ang kaharap?'),
friendNICE:S('Sinong friend ang pinaka-maaasahan?|Who gives the best advice?|Sino ang gusto mong kasama sa travel?|Who makes you laugh the most?|Sino ang pinaka-thoughtful?'),
friendMEAN:S('Who is most likely to cancel last minute?|Sino ang pinaka-mabagal mag-reply?|Who tells the corniest jokes?|Sino ang pinaka-magulo sa group?|Who would fail at keeping a secret?'),
friendNASTYc:S('Sino ang pinaka-malamang may mabahong medyas?|Who would eat food off the floor?|Sino ang pinaka-malakas humilik?|Who probably skips the ligo?|Sino ang pinaka-burara?'),
friendNASTYs:S('Sino ang pinaka-marupok?|Who is the biggest flirt?|Sino ang pinaka-malamang bumalik sa ex?|Who would win a kilig contest?|Sino ang may pinaka-maraming ka-talking stage?')};
const CATS=['Food & Drinks', 'Everyday Objects', 'Places & Hangouts', 'Jobs & Professions', 'Clothing & Accessories', 'Chores & Gawaing Bahay', 'Transportation & Commute', 'Emotions & Moods', 'Awkward & Relatable Moments', 'Relationships & Dating', 'School & Student Life', 'Health & Sakit', 'Celebrations & Holidays', 'Movies & TV Genres', 'Music & Audio', 'Sports & Fitness', 'Hobbies & Pastimes', 'Social Media & Internet', 'Apps & Gadgets', 'Animals & Pets', 'Weather & Nature', 'Travel & Destinations', 'Fantasy & Superpowers', 'Childhood & Nostalgia', 'Anime & Manga'];
DECKS['c0']=['Adobo:Ulam', 'Halo-halo:Panlamig', 'Kape:Umaga', 'Lumpia:Handaan', 'Milk tea:Pearls', 'Balut:Gabi'];
DECKS['c1']=['Tsinelas:Paa', 'Payong:Panahon', 'Susi:Pinto', 'Tabo:Banyo', 'Unan:Tulog', 'Salamin:Itsura'];
DECKS['c2']=['Mall:Aircon', 'Beach:Alon', 'Plaza:Tambay', 'Cafe:Upo', 'Palengke:Bili', 'Sinehan:Dilim'];
DECKS['c3']=['Nurse:Uniform', 'Guro:Turo', 'Pulis:Batas', 'Chef:Kusina', 'Piloto:Lipad', 'Barber:Gupit'];
DECKS['c4']=['Sumbrero:Ulo', 'Relo:Oras', 'Jacket:Lamig', 'Medyas:Paa', 'Sinturon:Bewang', 'Hikaw:Tenga'];
DECKS['c5']=['Laba:Sabon', 'Walis:Sahig', 'Plantsa:Init', 'Hugas:Pinggan', 'Luto:Kalan', 'Dilig:Halaman'];
DECKS['c6']=['Jeepney:Bayad', 'Tricycle:Kanto', 'MRT:Pila', 'Eroplano:Langit', 'Barko:Dagat', 'Bisikleta:Padyak'];
DECKS['c7']=['Kilig:Crush', 'Inis:Kulit', 'Kaba:Exam', 'Antok:Gabi', 'Selos:Iba', 'Tuwa:Balita'];
DECKS['c8']=['Nadapa:Sahig', 'Wrong send:Chat', 'Maling kaway:Kamay', 'Utot:Tunog', 'Nakalimot ng pangalan:Kilala', 'Walang pambayad:Wallet'];
DECKS['c9']=['Ligaw:Effort', 'Monthsary:Petsa', 'Ex:Dati', 'Ghosting:Reply', 'First date:Kaba', 'LDR:Layo'];
DECKS['c10']=['Thesis:Deadline', 'Recitation:Tawag', 'Baon:Pera', 'Quiz:Papel', 'Graduation:Toga', 'Cutting:Labas'];
DECKS['c11']=['Sipon:Ilong', 'Lagnat:Init', 'Ubo:Lalamunan', 'Bakuna:Karayom', 'Ngipin:Kirot', 'Sinok:Tubig'];
DECKS['c12']=['Pasko:Regalo', 'Bagong Taon:Ingay', 'Birthday:Cake', 'Kasal:Singsing', 'Fiesta:Banderitas', 'Halloween:Costume'];
DECKS['c13']=['Horror:Sigaw', 'Comedy:Tawa', 'Romance:Iyak', 'Action:Habulan', 'Teleserye:Gabi', 'Documentary:Totoo'];
DECKS['c14']=['Videoke:Kanta', 'Gitara:Kuwerdas', 'Headset:Tenga', 'Banda:Grupo', 'Podcast:Usapan', 'Speaker:Lakas'];
DECKS['c15']=['Basketball:Ring', 'Volleyball:Net', 'Boxing:Suntok', 'Gym:Buhat', 'Swimming:Tubig', 'Badminton:Raketa'];
DECKS['c16']=['Drawing:Lapis', 'Pagluluto:Lasa', 'Pangingisda:Antay', 'Gardening:Lupa', 'Chess:Isip', 'Photography:Larawan'];
DECKS['c17']=['Meme:Tawa', 'Selfie:Mukha', 'Hashtag:Simbolo', 'Vlog:Araw', 'Seen:Basa', 'Livestream:Ngayon'];
DECKS['c18']=['Cellphone:Bulsa', 'Laptop:Trabaho', 'Powerbank:Lowbat', 'Calculator:Bilang', 'Camera:Kuha', 'Alarm:Gising'];
DECKS['c19']=['Aso:Bantay', 'Pusa:Tulog', 'Kalabaw:Bukid', 'Ipis:Takot', 'Manok:Umaga', 'Isda:Tubig'];
DECKS['c20']=['Bagyo:Suspension', 'Bahaghari:Kulay', 'Bulkan:Usok', 'Ulan:Basa', 'Araw:Init', 'Talon:Ligo'];
DECKS['c21']=['Boracay:Buhangin', 'Baguio:Lamig', 'Palawan:Bangka', 'Japan:Sakura', 'Passport:Alis', 'Hotel:Tulog'];
DECKS['c22']=['Invisibility:Tago', 'Paglipad:Taas', 'Sirena:Buntot', 'Dragon:Apoy', 'Time travel:Nakaraan', 'Wizard:Mahika'];
DECKS['c23']=['Patintero:Linya', 'Tumbang preso:Lata', 'Teks:Baraha', 'Recess:Bell', 'Jolens:Butas', 'Text clan:Load'];
DECKS['c24']=['Ninja:Lihim', 'Isekai:Ibang mundo', 'Cosplay:Damit', 'Mecha:Robot', 'Senpai:Nakatatanda', 'Power-up:Lakas'];
DECKS.pinoy=[...DECKS.pinoyFil,...DECKS.pinoyEng];
