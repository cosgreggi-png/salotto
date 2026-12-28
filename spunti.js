// Spunti scelti a mano: il testo arriva da Wikipedia nella lingua attiva.
// [categoria, voce inglese, voce italiana, titolo italiano, titolo inglese]
const SPUNTI = `
arte|Girl with a Pearl Earring|La ragazza con l'orecchino non è un ritratto: è una «tronie»|She isn't a portrait: she is a "tronie"
arte|Isabella Stewart Gardner Museum|Il museo che espone le cornici vuote|The museum that displays empty frames
arte|Salvator Mundi (Leonardo)|Il quadro più caro del mondo, e i dubbi che lo circondano|The most expensive painting in the world, and the doubts around it
arte|The Garden of Earthly Delights|Il trittico che nessuno ha mai spiegato del tutto|The triptych nobody has fully explained
arte|Sofonisba Anguissola|La pittrice del Cinquecento lodata da Michelangelo|The Renaissance woman painter praised by Michelangelo
arte|Winged Victory of Samothrace|La Nike arrivò al Louvre in pezzi|The Nike reached the Louvre in pieces
arte|Ghent Altarpiece|L'opera a cui manca un pannello dal 1934|The masterpiece missing a panel since 1934
arte|Black Square (painting)|Un quadrato nero appeso come un'icona|A black square hung like an icon
arte|Hilma af Klint|Dipingeva astratto prima di Kandinskij, e lo tenne nascosto|She painted abstracts before Kandinsky, and kept them hidden
arte|Pentimento|Quando il pittore cambia idea e il quadro lo tradisce|When a painter changes their mind and the painting tells
arte|Portrait of Madame X|La spallina che fece scandalo a Parigi|The shoulder strap that scandalised Paris
arte|The Kiss (Klimt)|Klimt e la sua stagione d'oro, letteralmente|Klimt's golden period, quite literally
arte|Wabi-sabi|La bellezza delle cose imperfette|The beauty of imperfect things
arte|Trompe-l'œil|Dipingere per ingannare|Painting to deceive
filosofia|Hypatia|La filosofa di Alessandria uccisa dalla folla|The philosopher of Alexandria killed by a mob
filosofia|Diogenes|Il filosofo che viveva in una giara|The philosopher who lived in a jar
filosofia|Absurdism|Bisogna immaginare Sisifo felice?|Must we imagine Sisyphus happy?
filosofia|Hannah Arendt|Il male può essere banale|Evil can be banal
filosofia|Buridan's ass|Morire di fame tra due mucchi di fieno|Starving between two bales of hay
filosofia|Philosophical zombie|E se gli altri non provassero nulla?|What if other people felt nothing at all?
filosofia|Ring of Gyges|Ti comporteresti bene se nessuno potesse vederti?|Would you be honest if you were invisible?
filosofia|Eternal return|Rivivresti la tua vita identica, per sempre?|Would you live this same life again, for ever?
filosofia|Zhuangzi (book)|Un uomo che sogna di essere una farfalla, o il contrario|A man dreaming he is a butterfly, or the reverse
filosofia|Brain in a vat|Come fai a sapere di non essere un cervello in una vasca?|How do you know you aren't a brain in a vat?
filosofia|Simone Weil|La filosofa che andò a lavorare in fabbrica|The philosopher who went to work in a factory
filosofia|Trolley problem|Devieresti il tram?|Would you divert the trolley?
filosofia|Amor fati|Amare anche ciò che non hai scelto|Loving even what you did not choose
filosofia|Memento mori|Ricordarsi della morte, per vivere meglio|Remembering death, to live better
finanza|Luca Pacioli|Il frate della partita doppia, amico di Leonardo|The friar of double-entry, and Leonardo's friend
finanza|Mississippi Company|Lo scozzese che fece impazzire Parigi con la carta moneta|The Scotsman who drove Paris mad with paper money
finanza|Giffen good|Quando il prezzo sale e i poveri ne comprano di più|When the price rises and the poor buy more
finanza|Moral hazard|Chi non paga i rischi ne prende troppi|Those who don't pay for risk take too much of it
finanza|The Market for Lemons|Perché è difficile vendere un'auto usata onesta|Why it's hard to sell an honest used car
finanza|Bretton Woods system|L'accordo del 1944 che mise il dollaro al centro|The 1944 deal that put the dollar at the centre
finanza|Ponzi scheme|Pagare i vecchi investitori con i soldi dei nuovi|Paying old investors with new investors' money
finanza|Big Mac Index|Le valute misurate in hamburger|Currencies measured in hamburgers
finanza|Tragedy of the commons|Perché ciò che è di tutti si rovina|Why what belongs to all gets ruined
finanza|Black Wednesday|Il giorno in cui la sterlina uscì dallo SME|The day the pound crashed out of the ERM
finanza|Banca Monte dei Paschi di Siena|La banca più antica del mondo ancora attiva|The oldest bank in the world still in business
finanza|Victor Lustig|L'uomo che vendette la Torre Eiffel|The man who sold the Eiffel Tower
finanza|Sunk cost|Perché finiamo i film brutti|Why we sit through bad films
finanza|Hawala|Spedire denaro lontano senza spostarlo|Sending money far away without moving it
musica|Theremin|Lo strumento che si suona senza toccarlo|The instrument you play without touching
musica|Glass harmonica|Lo strumento di Franklin accusato di far impazzire|Franklin's instrument, accused of causing madness
musica|Clara Schumann|Non solo la moglie di Robert|Far more than Robert's wife
musica|Castrato|Le voci per cui l'Europa perdeva la testa|The voices Europe lost its head over
musica|Bayreuth Festival|Un teatro costruito per un solo compositore|A theatre built for a single composer
musica|4′33″|Un brano in cui nessuno suona|A piece in which nobody plays
musica|Antonio Stradivari|Stradivari: il mistero è nel legno?|Stradivari: is the secret in the wood?
musica|Niccolò Paganini|Il violinista accusato di un patto col diavolo|The violinist accused of a pact with the devil
musica|Hildegard of Bingen|Badessa, compositrice, medica, nel XII secolo|Abbess, composer and healer in the twelfth century
musica|Nadia Boulanger|L'insegnante di mezzo Novecento musicale|The woman who taught half of twentieth-century music
musica|Lisztomania|Le fan in delirio esistevano già nel 1841|Screaming fans already existed in 1841
musica|Tristan chord|L'accordo che incrinò l'armonia classica|The chord that cracked classical harmony
musica|Tarantella|Ballare per guarire da un morso|Dancing to cure a bite
letteratura|Epic of Gilgamesh|Il poema che raccontava il diluvio prima della Bibbia|The poem that told of the flood before the Bible
letteratura|One Thousand and One Nights|Aladino, forse, non c'era|Aladdin may not have been in it
letteratura|Codex Seraphinianus|L'enciclopedia di un mondo che non esiste|The encyclopaedia of a world that doesn't exist
letteratura|The Library of Babel|Una biblioteca che contiene ogni libro possibile|A library holding every possible book
letteratura|Elena Ferrante|La scrittrice famosa che nessuno ha mai visto|The famous author nobody has seen
letteratura|George Sand|Pantaloni, sigari e un nome da uomo|Trousers, cigars and a man's name
letteratura|Stendhal syndrome|Sentirsi male per troppa bellezza|Feeling faint from too much beauty
letteratura|Italo Svevo|L'industriale di vernici che prendeva lezioni da Joyce|The paint manufacturer who took lessons from Joyce
letteratura|Bloomsbury Group|Vivevano in quadrati e amavano in triangoli|They lived in squares and loved in triangles
letteratura|Voynich manuscript|Il libro che nessuno riesce a leggere|The book nobody can read
letteratura|Exquisite corpse|Scrivere una frase a più mani, senza guardare|Writing a sentence together, without looking
letteratura|Sei Shōnagon|La dama che faceva elenchi nell'anno Mille|The lady who wrote lists a thousand years ago
vivere|Sabrage|Aprire lo champagne con la sciabola|Opening champagne with a sabre
vivere|Kintsugi|Riparare con l'oro, senza nascondere la crepa|Mending with gold, without hiding the crack
vivere|Flâneur|L'arte di passeggiare senza meta|The art of strolling with no destination
vivere|Debutante|Che cosa vuol dire «debuttare in società»|What it means to come out in society
vivere|Language of flowers|Un mazzo di fiori come lettera cifrata|A bouquet as a coded letter
vivere|Earl Grey tea|Il conte Grey e il bergamotto|Earl Grey and the bergamot
vivere|Savile Row|La strada dove nasce l'abito su misura|The street where the bespoke suit was born
vivere|Cameo (carving)|Ritratti scolpiti negli strati di una pietra|Portraits carved in the layers of a stone
vivere|Salon (gathering)|I salotti dove le donne guidavano la conversazione|The salons where women steered the conversation
vivere|Dandy|L'eleganza come mestiere a tempo pieno|Elegance as a full-time occupation
vivere|Folly|Rovine finte per giardini veri|Fake ruins for real gardens
vivere|Eau de Cologne|Il profumo «di Colonia» lo creò un italiano|The scent of Cologne was made by an Italian
vivere|Orient Express|Il treno che unì Parigi e Costantinopoli|The train that linked Paris and Constantinople
vivere|Caffè Florian|Un caffè veneziano aperto dal 1720|A Venetian café open since 1720
`;
// Titoli italiani delle voci, ricavati da Wikipedia.
const VOCI = {"Girl with a Pearl Earring":"Ragazza col turbante","Isabella Stewart Gardner Museum":"Isabella Stewart-Gardner Museum","Salvator Mundi (Leonardo)":"Salvator mundi (Leonardo)","The Garden of Earthly Delights":"Trittico del Giardino delle delizie","Sofonisba Anguissola":"Sofonisba Anguissola","Winged Victory of Samothrace":"Nike di Samotracia","Ghent Altarpiece":"Polittico dell'Agnello Mistico","Black Square (painting)":"Quadrato nero","Hilma af Klint":"Hilma af Klint","Pentimento":"Pentimento (arte)","Portrait of Madame X":"Ritratto di Madame X","The Kiss (Klimt)":"Il bacio (Klimt)","Wabi-sabi":"Wabi-sabi","Trompe-l'œil":"Trompe-l'œil","Hypatia":"Ipazia","Diogenes":"Diogene di Sinope","Absurdism":"Assurdismo","Hannah Arendt":"Hannah Arendt","Buridan's ass":"Asino di Buridano","Philosophical zombie":"Zombi (filosofia)","Ring of Gyges":"Anello di Gige","Eternal return":"Eterno ritorno","Zhuangzi (book)":"Zhuāngzǐ (libro)","Brain in a vat":"Cervello in una vasca","Simone Weil":"Simone Weil","Trolley problem":"Problema del carrello ferroviario","Amor fati":"Amor fati","Memento mori":"Memento mori","Luca Pacioli":"Luca Pacioli","Mississippi Company":"Compagnia del Mississippi","Giffen good":"Bene di Giffen","Moral hazard":"Rischio morale","The Market for Lemons":"Il mercato dei limoni","Bretton Woods system":"Accordi di Bretton Woods","Ponzi scheme":"Schema Ponzi","Big Mac Index":"Indice Big Mac","Tragedy of the commons":"Tragedia dei beni comuni","Black Wednesday":"Mercoledì nero","Banca Monte dei Paschi di Siena":"Banca Monte dei Paschi di Siena","Victor Lustig":"Victor Lustig","Sunk cost":"Costo irrecuperabile","Hawala":"Hawala","Theremin":"Theremin","Glass harmonica":"Armonica a bicchieri","Clara Schumann":"Clara Schumann","Castrato":"Castrato (musica)","Bayreuth Festival":"Festival di Bayreuth","4′33″":"4'33\"","Antonio Stradivari":"Antonio Stradivari","Niccolò Paganini":"Niccolò Paganini","Hildegard of Bingen":"Ildegarda di Bingen","Nadia Boulanger":"Nadia Boulanger","Lisztomania":"Lisztomania","Tristan chord":"Accordo di Tristano","Tarantella":"Tarantella","Epic of Gilgamesh":"Epopea di Gilgameš","One Thousand and One Nights":"Le mille e una notte","Codex Seraphinianus":"Codex Seraphinianus","The Library of Babel":"La biblioteca di Babele","Elena Ferrante":"Elena Ferrante","George Sand":"George Sand","Stendhal syndrome":"Sindrome di Stendhal","Italo Svevo":"Italo Svevo","Bloomsbury Group":"Bloomsbury Group","Voynich manuscript":"Manoscritto Voynich","Exquisite corpse":"Cadaveri eccellenti","Sei Shōnagon":"Sei Shōnagon","Sabrage":"Sabrage","Kintsugi":"Kintsugi","Flâneur":"Flâneur","Debutante":"Ballo delle debuttanti","Language of flowers":"Linguaggio dei fiori","Earl Grey tea":"Earl Grey","Savile Row":"Savile Row","Cameo (carving)":"Cammeo","Salon (gathering)":"Salotto letterario","Dandy":"Dandismo","Folly":"Capriccio (architettura)","Eau de Cologne":"Acqua di Colonia","Orient Express":"Orient Express","Caffè Florian":"Caffè Florian","Ultramarine":"Blu oltremare","Mummy brown":"Bruno di mummia","Arnolfini Portrait":"Ritratto dei coniugi Arnolfini","Artemisia Gentileschi":"Artemisia Gentileschi","Han van Meegeren":"Han van Meegeren","The Ambassadors (Holbein)":"Ambasciatori (Holbein il Giovane)","Vincenzo Peruggia":"Vincenzo Peruggia","The Great Wave off Kanagawa":"La grande onda di Kanagawa","Baruch Spinoza":"Baruch Spinoza","Blaise Pascal":"Blaise Pascal","Hedgehog's dilemma":"Dilemma del porcospino","Haus Wittgenstein":"Casa Wittgenstein","Jeremy Bentham":"Jeremy Bentham","Ship of Theseus":"Paradosso della nave di Teseo","Experience machine":"Macchina dell'esperienza","Epicurus":"Epicuro","Medici Bank":"Banco dei Medici","South Sea Company":"South Sea Company","Goodhart's law":"Legge di Goodhart","Veblen good":"Bene Veblen","Long-Term Capital Management":"Long-Term Capital Management","Rai stones":"Rai (moneta)","Thales of Miletus":"Talete","Perpetual bond":"Obbligazione perpetua","Farinelli":"Farinelli","Vexations":"Vexations","Miserere (Allegri)":"Miserere (Allegri)","Carlo Gesualdo":"Carlo Gesualdo","Fanny Mendelssohn":"Fanny Mendelssohn","Symphony No. 45 (Haydn)":"Sinfonia n. 45 (Haydn)","Fernando Pessoa":"Fernando Pessoa","Mary Shelley":"Mary Shelley","Dead Souls":"Le anime morte","Emily Dickinson":"Emily Dickinson","A Void":"La scomparsa","The Tale of Genji":"Genji monogatari","Pineapple":"Ananas comosus","Hand fan":"Ventaglio","Grand Tour":"Grand Tour","Polo":"Polo (sport)","Palais Garnier":"Opéra Garnier","Philosophy":"Filosofia","Socrates":"Socrate","Allegory of the cave":"Mito della caverna","Golden mean (philosophy)":"Aurea mediocritas","Stoicism":"Stoicismo","Cogito, ergo sum":"Cogito ergo sum","Categorical imperative":"Imperativo categorico","God is dead":"Dio è morto","Existentialism":"Esistenzialismo","Metropolitan Museum of Art":"Metropolitan Museum of Art","History of art":"Storia dell'arte","Holy Trinity (Masaccio)":"Trinità (Masaccio)","The Calling of St Matthew":"Vocazione di san Matteo","Ecstasy of Saint Teresa":"Estasi di santa Teresa d'Avila","Impression, Sunrise":"Impressione, levar del sole","Les Demoiselles d'Avignon":"Les demoiselles d'Avignon","Fountain (Duchamp)":"Fontana (Duchamp)","Index fund":"Fondo indicizzato","Dollar cost averaging":"Piano d'accumulo del capitale","Disposition effect":"Effetto di disposizione","Sharpe ratio":"Indice di Sharpe","Bond duration":"Duration","401(k)":"401(k)","Panic of 1907":"Panico del 1907","Sprezzatura":"Sprezzatura","The Four Hundred (Gilded Age)":"I Quattrocento","Black tie":"Smoking","Cicisbeo":"Cicisbeo","Madame Clicquot Ponsardin":"Madame Clicquot Ponsardin","Negroni":"Negroni","Studiolo from the Ducal Palace in Gubbio":"Studiolo di Guidobaldo da Montefeltro"};
