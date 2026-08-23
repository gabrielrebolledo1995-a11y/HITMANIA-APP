const CHANNEL_NAME='hitmania-tv',
      STATE_KEY='hitmaniaTVState',
      GAME_STATE_KEY='hitmaniaGameState';
const BC=('BroadcastChannel'in window)?new BroadcastChannel(CHANNEL_NAME):null;
let tvWindow=null, int=null;
const DEFAULT_CONFIG= {
    roundTime:30, correctPoints:1, errorPoints:-1, team1:'Equipo 1', team2:'Equipo 2', showTimer:true, sounds:true, animations:true
}
;
let config= {
    ...DEFAULT_CONFIG
}
;
let state= {
    round:1, category:'', song:null, time:30, s1:0, s2:0, team1:'Equipo 1', team2:'Equipo 2', revealed:false, view:'game'
}
;
const defaults = [

    // =========================
// ROCK NACIONAL
// =========================
['ROCK NACIONAL', 'De música ligera', 'Soda Stereo', 12],
['ROCK NACIONAL', 'Persiana americana', 'Soda Stereo', 34],
['ROCK NACIONAL', 'Cuando pase el temblor', 'Soda Stereo', 26],
['ROCK NACIONAL', 'En la ciudad de la furia', 'Soda Stereo', 48],
['ROCK NACIONAL', 'Prófugos', 'Soda Stereo', 38],

['ROCK NACIONAL', 'Mil horas', 'Los Abuelos de la Nada', 26],
['ROCK NACIONAL', 'Costumbres argentinas', 'Los Abuelos de la Nada', 25],

['ROCK NACIONAL', 'Lamento boliviano', 'Enanitos Verdes', 28],
['ROCK NACIONAL', 'La muralla verde', 'Enanitos Verdes', 22],
['ROCK NACIONAL', 'Por el resto', 'Enanitos Verdes', 37],

['ROCK NACIONAL', 'Matador', 'Los Fabulosos Cadillacs', 28],
['ROCK NACIONAL', 'Mal bicho', 'Los Fabulosos Cadillacs', 35],
['ROCK NACIONAL', 'Siguiendo la luna', 'Los Fabulosos Cadillacs', 32],
['ROCK NACIONAL', 'Vasos vacíos', 'Los Fabulosos Cadillacs', 36],

['ROCK NACIONAL', 'Flaca', 'Andrés Calamaro', 42],
['ROCK NACIONAL', 'Paloma', 'Andrés Calamaro', 40],
['ROCK NACIONAL', 'Te quiero igual', 'Andrés Calamaro', 35],

['ROCK NACIONAL', 'Sin documentos', 'Los Rodríguez', 25],
['ROCK NACIONAL', 'Mucho mejor', 'Los Rodríguez', 31],

['ROCK NACIONAL', 'Ji ji ji', 'Patricio Rey y sus Redonditos de Ricota', 48],
['ROCK NACIONAL', 'Un poco de amor francés', 'Patricio Rey y sus Redonditos de Ricota', 43],
['ROCK NACIONAL', 'La bestia pop', 'Patricio Rey y sus Redonditos de Ricota', 31],
['ROCK NACIONAL', 'Mi perro dinamita', 'Patricio Rey y sus Redonditos de Ricota', 25],

['ROCK NACIONAL', 'El sensei', 'Las Pastillas del Abuelo', 37],
['ROCK NACIONAL', 'Rompecabezas de amor', 'Las Pastillas del Abuelo', 43],

['ROCK NACIONAL', 'El viejo', 'La Vela Puerca', 26],
['ROCK NACIONAL', 'Zafar', 'La Vela Puerca', 33],
['ROCK NACIONAL', 'Va a escampar', 'La Vela Puerca', 35],

['ROCK NACIONAL', 'Ya no sé qué hacer conmigo', 'El Cuarteto de Nos', 28],
['ROCK NACIONAL', 'Yendo a la casa de Damián', 'El Cuarteto de Nos', 31],
['ROCK NACIONAL', 'El hijo de Hernández', 'El Cuarteto de Nos', 34],
['ROCK NACIONAL', 'Invierno del 92', 'El Cuarteto de Nos', 25],

['ROCK NACIONAL', 'Seguir viviendo sin tu amor', 'Luis Alberto Spinetta', 37],
['ROCK NACIONAL', 'Muchacha ojos de papel', 'Almendra', 25],

['ROCK NACIONAL', 'Demoliendo hoteles', 'Charly García', 28],
['ROCK NACIONAL', 'Nos siguen pegando abajo', 'Charly García', 23],
['ROCK NACIONAL', 'Rezo por vos', 'Charly García y Luis Alberto Spinetta', 36],

['ROCK NACIONAL', 'Mariposa tecknicolor', 'Fito Páez', 38],
['ROCK NACIONAL', 'El amor después del amor', 'Fito Páez', 34],
['ROCK NACIONAL', '11 y 6', 'Fito Páez', 31],

   // =========================
// REGGAETÓN
// =========================
['REGGAETÓN', 'Gasolina', 'Daddy Yankee', 18],
['REGGAETÓN', 'Lo que pasó, pasó', 'Daddy Yankee', 34],
['REGGAETÓN', 'Rompe', 'Daddy Yankee', 30],
['REGGAETÓN', 'Limbo', 'Daddy Yankee', 35],
['REGGAETÓN', 'Llamado de emergencia', 'Daddy Yankee', 42],

['REGGAETÓN', 'Dale Don Dale', 'Don Omar', 28],
['REGGAETÓN', 'Dile', 'Don Omar', 30],
['REGGAETÓN', 'Salió el sol', 'Don Omar', 40],
['REGGAETÓN', 'Danza Kuduro', 'Don Omar ft. Lucenzo', 44],
['REGGAETÓN', 'Taboo', 'Don Omar', 37],

['REGGAETÓN', 'Rakata', 'Wisin & Yandel', 28],
['REGGAETÓN', 'Algo me gusta de ti', 'Wisin & Yandel ft. Chris Brown y T-Pain', 39],
['REGGAETÓN', 'Abusadora', 'Wisin & Yandel', 32],
['REGGAETÓN', 'Pam Pam', 'Wisin & Yandel', 27],

['REGGAETÓN', 'Pa’ que retozen', 'Tego Calderón', 25],
['REGGAETÓN', 'Guasa Guasa', 'Tego Calderón', 27],
['REGGAETÓN', 'Métele sazón', 'Tego Calderón', 30],

['REGGAETÓN', 'Atrévete-te-te', 'Calle 13', 30],
['REGGAETÓN', 'No hay nadie como tú', 'Calle 13 ft. Café Tacvba', 38],

['REGGAETÓN', 'Noche de sexo', 'Wisin & Yandel ft. Romeo Santos', 35],
['REGGAETÓN', 'Mayor que yo', 'Luny Tunes y varios artistas', 34],
['REGGAETÓN', 'Noche de entierro', 'Daddy Yankee, Wisin & Yandel y varios artistas', 40],

['REGGAETÓN', 'Despacito', 'Luis Fonsi ft. Daddy Yankee', 42],
['REGGAETÓN', 'Échame la culpa', 'Luis Fonsi ft. Demi Lovato', 35],

['REGGAETÓN', 'Felices los 4', 'Maluma', 39],
['REGGAETÓN', 'Hawái', 'Maluma', 42],
['REGGAETÓN', 'Borró cassette', 'Maluma', 35],

['REGGAETÓN', 'Ginza', 'J Balvin', 32],
['REGGAETÓN', 'Mi gente', 'J Balvin y Willy William', 38],
['REGGAETÓN', 'Ay vamos', 'J Balvin', 40],
['REGGAETÓN', 'Safari', 'J Balvin ft. Pharrell Williams, BIA y Sky', 36],

['REGGAETÓN', 'Safaera', 'Bad Bunny, Jowell & Randy y Ñengo Flow', 58],
['REGGAETÓN', 'Callaíta', 'Bad Bunny y Tainy', 42],
['REGGAETÓN', 'Tití me preguntó', 'Bad Bunny', 37],
['REGGAETÓN', 'Me porto bonito', 'Bad Bunny y Chencho Corleone', 38],

['REGGAETÓN', 'Tusa', 'Karol G ft. Nicki Minaj', 37],
['REGGAETÓN', 'Bichota', 'Karol G', 35],
['REGGAETÓN', 'Provenza', 'Karol G', 38],
['REGGAETÓN', 'TQG', 'Karol G y Shakira', 36],

['REGGAETÓN', 'Pepas', 'Farruko', 45],

    // =========================
// PLENA URUGUAYA
// =========================
['PLENA URUGUAYA', 'Mayonesa', 'Chocolate', 25],
['PLENA URUGUAYA', 'Agáchate', 'Chocolate', 32],
['PLENA URUGUAYA', 'No rompas más', 'Chocolate', 28],
['PLENA URUGUAYA', 'El baile del gusano', 'Chocolate', 30],

['PLENA URUGUAYA', 'A don José', 'Karibe con K', 24],
['PLENA URUGUAYA', 'La ventanita', 'Karibe con K', 31],
['PLENA URUGUAYA', 'Nunca voy a olvidarte', 'Karibe con K', 36],

['PLENA URUGUAYA', 'Comadre Compadre', 'Monterrojo', 28],
['PLENA URUGUAYA', 'Tu falta de querer', 'Monterrojo', 35],

['PLENA URUGUAYA', 'Te vas', 'Sonido Profesional', 30],
['PLENA URUGUAYA', 'Amor de compra y venta', 'Sonido Profesional', 38],

['PLENA URUGUAYA', 'Locuras contigo', 'Nietos del Futuro', 34],
['PLENA URUGUAYA', 'No podrás', 'Nietos del Futuro', 32],

['PLENA URUGUAYA', 'Llamada de mi ex', 'Los Fatales', 35],
['PLENA URUGUAYA', 'Pizza, birra y faso', 'Los Fatales', 28],
['PLENA URUGUAYA', 'Comadre', 'Los Fatales', 31],
['PLENA URUGUAYA', 'El meneaito', 'Los Fatales', 26],

['PLENA URUGUAYA', 'Soy sabalero', 'Lucas Sugo', 30],
['PLENA URUGUAYA', 'Cinco minutos', 'Lucas Sugo', 37],
['PLENA URUGUAYA', 'Hechicera', 'Lucas Sugo', 34],

['PLENA URUGUAYA', 'Me enamoré', 'Marama', 38],
['PLENA URUGUAYA', 'Loquita', 'Marama', 30],
['PLENA URUGUAYA', 'Todo comenzó bailando', 'Marama', 32],
['PLENA URUGUAYA', 'Nena', 'Marama', 34],

['PLENA URUGUAYA', 'No te vayas', 'Rombai', 32],
['PLENA URUGUAYA', 'Locuras contigo', 'Rombai', 36],
['PLENA URUGUAYA', 'Cuando se pone a bailar', 'Rombai', 30],
['PLENA URUGUAYA', 'Yo también', 'Rombai', 34],

['PLENA URUGUAYA', 'Ahora', 'AX13', 30],
['PLENA URUGUAYA', 'Bésame', 'AX13', 34],

    // =========================
// HITS DE LOS 80
// =========================
['HITS DE LOS 80', 'Livin’ on a Prayer', 'Bon Jovi', 60],
['HITS DE LOS 80', 'You Give Love a Bad Name', 'Bon Jovi', 42],

['HITS DE LOS 80', 'Billie Jean', 'Michael Jackson', 42],
['HITS DE LOS 80', 'Beat It', 'Michael Jackson', 36],
['HITS DE LOS 80', 'Thriller', 'Michael Jackson', 60],
['HITS DE LOS 80', 'Smooth Criminal', 'Michael Jackson', 48],
['HITS DE LOS 80', 'Bad', 'Michael Jackson', 35],

['HITS DE LOS 80', 'Like a Virgin', 'Madonna', 30],
['HITS DE LOS 80', 'Material Girl', 'Madonna', 33],
['HITS DE LOS 80', 'La Isla Bonita', 'Madonna', 37],
['HITS DE LOS 80', 'Like a Prayer', 'Madonna', 46],

['HITS DE LOS 80', 'Take On Me', 'a-ha', 42],
['HITS DE LOS 80', 'The Final Countdown', 'Europe', 55],
['HITS DE LOS 80', 'Eye of the Tiger', 'Survivor', 36],
['HITS DE LOS 80', 'Sweet Child O’ Mine', 'Guns N’ Roses', 56],
['HITS DE LOS 80', 'Paradise City', 'Guns N’ Roses', 52],

['HITS DE LOS 80', 'Every Breath You Take', 'The Police', 38],
['HITS DE LOS 80', 'With or Without You', 'U2', 52],
['HITS DE LOS 80', 'I Still Haven’t Found What I’m Looking For', 'U2', 40],

['HITS DE LOS 80', 'Africa', 'Toto', 47],
['HITS DE LOS 80', 'Rosanna', 'Toto', 42],

['HITS DE LOS 80', 'Girls Just Want to Have Fun', 'Cyndi Lauper', 36],
['HITS DE LOS 80', 'Time After Time', 'Cyndi Lauper', 45],

['HITS DE LOS 80', 'Wake Me Up Before You Go-Go', 'Wham!', 30],
['HITS DE LOS 80', 'Careless Whisper', 'George Michael', 52],
['HITS DE LOS 80', 'Faith', 'George Michael', 33],

['HITS DE LOS 80', 'Another One Bites the Dust', 'Queen', 27],
['HITS DE LOS 80', 'I Want to Break Free', 'Queen', 32],
['HITS DE LOS 80', 'Radio Ga Ga', 'Queen', 44],

['HITS DE LOS 80', 'Don’t Stop Believin’', 'Journey', 58],
['HITS DE LOS 80', 'Jump', 'Van Halen', 25],
['HITS DE LOS 80', 'Nothing’s Gonna Stop Us Now', 'Starship', 37],
['HITS DE LOS 80', 'Maniac', 'Michael Sembello', 30],
['HITS DE LOS 80', 'Footloose', 'Kenny Loggins', 28],
['HITS DE LOS 80', 'Flashdance... What a Feeling', 'Irene Cara', 42],
['HITS DE LOS 80', 'Walking on Sunshine', 'Katrina & The Waves', 29],
['HITS DE LOS 80', 'Never Gonna Give You Up', 'Rick Astley', 34],
['HITS DE LOS 80', 'Heaven Is a Place on Earth', 'Belinda Carlisle', 36],
['HITS DE LOS 80', 'Total Eclipse of the Heart', 'Bonnie Tyler', 55],
    ['HITS DE LOS 80', 'Livin’ on a Prayer', 'Bon Jovi', 60],

   // =========================
// HITS DE LOS 90
// =========================
['HITS DE LOS 90', 'I Want It That Way', 'Backstreet Boys', 45],
['HITS DE LOS 90', 'Everybody (Backstreet’s Back)', 'Backstreet Boys', 38],
['HITS DE LOS 90', 'As Long As You Love Me', 'Backstreet Boys', 36],
['HITS DE LOS 90', 'Larger Than Life', 'Backstreet Boys', 42],

['HITS DE LOS 90', 'Baby One More Time', 'Britney Spears', 34],
['HITS DE LOS 90', 'Sometimes', 'Britney Spears', 36],
['HITS DE LOS 90', '(You Drive Me) Crazy', 'Britney Spears', 35],

['HITS DE LOS 90', 'Genie in a Bottle', 'Christina Aguilera', 37],
['HITS DE LOS 90', 'What a Girl Wants', 'Christina Aguilera', 33],

['HITS DE LOS 90', 'Wannabe', 'Spice Girls', 24],
['HITS DE LOS 90', 'Spice Up Your Life', 'Spice Girls', 30],
['HITS DE LOS 90', 'Viva Forever', 'Spice Girls', 42],

['HITS DE LOS 90', 'Barbie Girl', 'Aqua', 28],
['HITS DE LOS 90', 'Blue (Da Ba Dee)', 'Eiffel 65', 37],
['HITS DE LOS 90', 'Rhythm Is a Dancer', 'Snap!', 33],
['HITS DE LOS 90', 'Mr. Vain', 'Culture Beat', 31],
['HITS DE LOS 90', 'Scatman', 'Scatman John', 26],

['HITS DE LOS 90', 'The Sign', 'Ace of Base', 30],
['HITS DE LOS 90', 'All That She Wants', 'Ace of Base', 32],

['HITS DE LOS 90', 'Macarena', 'Los del Río', 35],
['HITS DE LOS 90', 'Mambo No. 5', 'Lou Bega', 27],

['HITS DE LOS 90', 'Torn', 'Natalie Imbruglia', 42],
['HITS DE LOS 90', 'Kiss Me', 'Sixpence None the Richer', 39],

['HITS DE LOS 90', 'Wonderwall', 'Oasis', 44],
['HITS DE LOS 90', 'Don’t Look Back in Anger', 'Oasis', 48],

['HITS DE LOS 90', 'Losing My Religion', 'R.E.M.', 46],
['HITS DE LOS 90', 'Zombie', 'The Cranberries', 43],
['HITS DE LOS 90', 'Basket Case', 'Green Day', 29],
['HITS DE LOS 90', 'Good Riddance (Time of Your Life)', 'Green Day', 33],

['HITS DE LOS 90', 'Smells Like Teen Spirit', 'Nirvana', 60],
['HITS DE LOS 90', 'Come As You Are', 'Nirvana', 34],

['HITS DE LOS 90', 'November Rain', 'Guns N’ Roses', 72],

['HITS DE LOS 90', 'Iris', 'Goo Goo Dolls', 53],
['HITS DE LOS 90', 'Torn', 'Natalie Imbruglia', 42],

['HITS DE LOS 90', 'My Heart Will Go On', 'Celine Dion', 55],
['HITS DE LOS 90', 'Believe', 'Cher', 40],
['HITS DE LOS 90', 'No Scrubs', 'TLC', 35],
['HITS DE LOS 90', 'MMMBop', 'Hanson', 28],
['HITS DE LOS 90', 'Livin’ la Vida Loca', 'Ricky Martin', 36],

    // =========================
// HITS DE LOS 2000
// =========================
['HITS DE LOS 2000', 'Color esperanza', 'Diego Torres', 25],
['HITS DE LOS 2000', 'A Dios le pido', 'Juanes', 33],
['HITS DE LOS 2000', 'Nada fue un error', 'Coti', 41],
['HITS DE LOS 2000', 'Complicated', 'Avril Lavigne', 34],
['HITS DE LOS 2000', 'Sk8er Boi', 'Avril Lavigne', 28],
['HITS DE LOS 2000', 'Im With You', 'Avril Lavigne', 45],

['HITS DE LOS 2000', 'In the End', 'Linkin Park', 40],
['HITS DE LOS 2000', 'Numb', 'Linkin Park', 36],
['HITS DE LOS 2000', 'Breaking the Habit', 'Linkin Park', 39],

['HITS DE LOS 2000', 'Hey Ya!', 'Outkast', 30],
['HITS DE LOS 2000', 'Crazy', 'Gnarls Barkley', 42],

['HITS DE LOS 2000', 'Beautiful Day', 'U2', 35],
['HITS DE LOS 2000', 'Boulevard of Broken Dreams', 'Green Day', 47],
['HITS DE LOS 2000', 'American Idiot', 'Green Day', 28],

['HITS DE LOS 2000', 'Seven Nation Army', 'The White Stripes', 33],
['HITS DE LOS 2000', 'Mr. Brightside', 'The Killers', 42],
['HITS DE LOS 2000', 'Somebody Told Me', 'The Killers', 31],

['HITS DE LOS 2000', 'Whenever Wherever', 'Shakira', 36],
['HITS DE LOS 2000', 'La Tortura', 'Shakira', 39],
['HITS DE LOS 2000', 'Hips Dont Lie', 'Shakira', 40],

['HITS DE LOS 2000', 'Umbrella', 'Rihanna', 34],
['HITS DE LOS 2000', 'Pon de Replay', 'Rihanna', 30],
['HITS DE LOS 2000', 'Disturbia', 'Rihanna', 38],

['HITS DE LOS 2000', 'Crazy in Love', 'Beyonce', 31],
['HITS DE LOS 2000', 'Single Ladies', 'Beyonce', 36],

['HITS DE LOS 2000', 'Poker Face', 'Lady Gaga', 35],
['HITS DE LOS 2000', 'Just Dance', 'Lady Gaga', 33],
['HITS DE LOS 2000', 'Bad Romance', 'Lady Gaga', 44],

['HITS DE LOS 2000', 'Viva la Vida', 'Coldplay', 40],
['HITS DE LOS 2000', 'Clocks', 'Coldplay', 46],
['HITS DE LOS 2000', 'Speed of Sound', 'Coldplay', 42],

['HITS DE LOS 2000', 'Apologize', 'OneRepublic', 37],
['HITS DE LOS 2000', 'Bleeding Love', 'Leona Lewis', 45],
['HITS DE LOS 2000', 'Hey Soul Sister', 'Train', 31],
['HITS DE LOS 2000', 'Use Somebody', 'Kings of Leon', 47],
['HITS DE LOS 2000', 'Youre Beautiful', 'James Blunt', 42],

['HITS DE LOS 2000', 'This Love', 'Maroon 5', 35],
['HITS DE LOS 2000', 'She Will Be Loved', 'Maroon 5', 44],

['HITS DE LOS 2000', 'Feel', 'Robbie Williams', 46],
['HITS DE LOS 2000', 'Hung Up', 'Madonna', 34],

    // =========================
// CUMBIA ARGENTINA
// =========================
['CUMBIA ARGENTINA', 'Bombon asesino', 'Los Palmeras', 30],
['CUMBIA ARGENTINA', 'Soy sabalero', 'Los Palmeras', 28],
['CUMBIA ARGENTINA', 'Olvidala', 'Los Palmeras', 42],
['CUMBIA ARGENTINA', 'El embrujo', 'Los Palmeras', 34],
['CUMBIA ARGENTINA', 'Perra', 'Los Palmeras', 31],

['CUMBIA ARGENTINA', 'Una cerveza', 'Rafaga', 38],
['CUMBIA ARGENTINA', 'Mentirosa', 'Rafaga', 29],
['CUMBIA ARGENTINA', 'Aguita', 'Rafaga', 27],
['CUMBIA ARGENTINA', 'La luna y tu', 'Rafaga', 36],

['CUMBIA ARGENTINA', 'Yo tomo licor', 'Amar Azul', 25],
['CUMBIA ARGENTINA', 'Yo me enamore', 'Amar Azul', 31],
['CUMBIA ARGENTINA', 'El polvito del amor', 'Amar Azul', 33],
['CUMBIA ARGENTINA', 'Cumbia nena', 'Amar Azul', 30],

['CUMBIA ARGENTINA', 'Nunca me faltes', 'Antonio Rios', 39],
['CUMBIA ARGENTINA', 'Yo me estoy enamorando', 'Antonio Rios', 35],

['CUMBIA ARGENTINA', 'La ventanita', 'Grupo Sombras', 30],
['CUMBIA ARGENTINA', 'Boquita de caramelo', 'Grupo Sombras', 32],

['CUMBIA ARGENTINA', 'Como la voy a olvidar', 'Los Charros', 40],
['CUMBIA ARGENTINA', 'Amores como el nuestro', 'Los Charros', 37],

['CUMBIA ARGENTINA', 'Jurabas tu', 'Los del Fuego', 35],
['CUMBIA ARGENTINA', 'Marchate ahora', 'Los del Fuego', 32],

['CUMBIA ARGENTINA', 'Nunca voy a olvidarte', 'Grupo Green', 38],
['CUMBIA ARGENTINA', 'Eres', 'Grupo Green', 35],

['CUMBIA ARGENTINA', 'Te vas', 'La Nueva Luna', 33],
['CUMBIA ARGENTINA', 'Iluminara', 'La Nueva Luna', 37],
['CUMBIA ARGENTINA', 'La carta', 'La Nueva Luna', 34],

['CUMBIA ARGENTINA', 'El amor de su vida', 'La Base', 36],
['CUMBIA ARGENTINA', 'Sabes', 'La Base', 31],

['CUMBIA ARGENTINA', 'Se parece mas a ti', 'Jambao', 34],
['CUMBIA ARGENTINA', 'La cumbia', 'Jambao', 28],
['CUMBIA ARGENTINA', 'No llora', 'Jambao', 33],

['CUMBIA ARGENTINA', 'Pega la vuelta', 'Grupo Red', 35],
['CUMBIA ARGENTINA', 'Dime como', 'Grupo Trinidad', 36],
['CUMBIA ARGENTINA', 'Como hare', 'Grupo Trinidad', 39],

['CUMBIA ARGENTINA', 'Fuiste', 'Gilda', 38],
['CUMBIA ARGENTINA', 'No me arrepiento de este amor', 'Gilda', 34],
['CUMBIA ARGENTINA', 'Paisaje', 'Gilda', 42],
['CUMBIA ARGENTINA', 'Corazon valiente', 'Gilda', 36],
   // =========================
// CUARTETO
// =========================
['CUARTETO', 'La mano de Dios', 'Rodrigo', 20],
['CUARTETO', 'Soy cordobes', 'Rodrigo', 28],
['CUARTETO', 'Ocho cuarenta', 'Rodrigo', 34],
['CUARTETO', 'Lo mejor del amor', 'Rodrigo', 39],
['CUARTETO', 'Amor clasificado', 'Rodrigo', 36],
['CUARTETO', 'Yerba mala', 'Rodrigo', 30],
['CUARTETO', 'Como le digo', 'Rodrigo', 35],
['CUARTETO', 'Que ironia', 'Rodrigo', 33],
['CUARTETO', 'Fuego y pasion', 'Rodrigo', 37],
['CUARTETO', 'Por lo que yo te quiero', 'Rodrigo', 34],

['CUARTETO', 'Quien se ha tomado todo el vino', 'La Mona Jimenez', 30],
['CUARTETO', 'Beso a beso', 'La Mona Jimenez', 34],
['CUARTETO', 'Ramito de violetas', 'La Mona Jimenez', 39],
['CUARTETO', 'El federal', 'La Mona Jimenez', 28],
['CUARTETO', 'Por boludo', 'La Mona Jimenez', 32],

['CUARTETO', 'Adios', 'La Konga', 42],
['CUARTETO', 'Ya no vuelvas', 'La Konga', 38],
['CUARTETO', 'Fama de diabla', 'La Konga', 36],
['CUARTETO', 'El mismo aire', 'La Konga', 39],
['CUARTETO', 'Universo paralelo', 'La Konga', 41],

['CUARTETO', 'Olvidala', 'Ulises Bueno', 41],
['CUARTETO', 'Intento', 'Ulises Bueno', 35],
['CUARTETO', 'Ahora mirame', 'Ulises Bueno', 38],
['CUARTETO', 'Dale vieja dale', 'Ulises Bueno', 31],
['CUARTETO', 'Gabriela', 'Ulises Bueno', 36],

['CUARTETO', 'Que bello', 'Jean Carlos', 34],
['CUARTETO', 'No me olvides', 'Jean Carlos', 37],
['CUARTETO', 'A prueba de hombres', 'Jean Carlos', 39],

['CUARTETO', 'Te extraño', 'Sabroso', 42],
['CUARTETO', 'Llego tu papi', 'Sabroso', 30],
['CUARTETO', 'Amor de compra y venta', 'Sabroso', 36],

['CUARTETO', 'No podras', 'Damian Cordoba', 39],
['CUARTETO', 'Dueña de todos mis sueños', 'Damian Cordoba', 41],
['CUARTETO', 'Vuela vuela', 'Damian Cordoba', 34],

['CUARTETO', 'Infiel', 'Q Lokura', 36],
['CUARTETO', 'Mil preguntas', 'Q Lokura', 34],
['CUARTETO', 'Aventura', 'Q Lokura', 37],
['CUARTETO', 'Otra noche', 'Q Lokura', 35],
   // =========================
// POP INTERNACIONAL
// =========================
['POP INTERNACIONAL', 'Shape of You', 'Ed Sheeran', 40],
['POP INTERNACIONAL', 'Perfect', 'Ed Sheeran', 42],
['POP INTERNACIONAL', 'Thinking Out Loud', 'Ed Sheeran', 45],
['POP INTERNACIONAL', 'Photograph', 'Ed Sheeran', 40],

['POP INTERNACIONAL', 'Firework', 'Katy Perry', 39],
['POP INTERNACIONAL', 'Roar', 'Katy Perry', 34],
['POP INTERNACIONAL', 'Dark Horse', 'Katy Perry', 42],
['POP INTERNACIONAL', 'Teenage Dream', 'Katy Perry', 37],

['POP INTERNACIONAL', 'Rolling in the Deep', 'Adele', 42],
['POP INTERNACIONAL', 'Someone Like You', 'Adele', 55],
['POP INTERNACIONAL', 'Set Fire to the Rain', 'Adele', 40],
['POP INTERNACIONAL', 'Hello', 'Adele', 48],

['POP INTERNACIONAL', 'Shake It Off', 'Taylor Swift', 34],
['POP INTERNACIONAL', 'Blank Space', 'Taylor Swift', 40],
['POP INTERNACIONAL', 'Love Story', 'Taylor Swift', 43],
['POP INTERNACIONAL', 'You Belong With Me', 'Taylor Swift', 39],

['POP INTERNACIONAL', 'Just the Way You Are', 'Bruno Mars', 36],
['POP INTERNACIONAL', 'Locked Out of Heaven', 'Bruno Mars', 34],
['POP INTERNACIONAL', 'Treasure', 'Bruno Mars', 31],
['POP INTERNACIONAL', '24K Magic', 'Bruno Mars', 35],

['POP INTERNACIONAL', 'Happy', 'Pharrell Williams', 29],
['POP INTERNACIONAL', 'Cant Stop the Feeling', 'Justin Timberlake', 33],
['POP INTERNACIONAL', 'SexyBack', 'Justin Timberlake', 31],
['POP INTERNACIONAL', 'Mirrors', 'Justin Timberlake', 46],

['POP INTERNACIONAL', 'Sorry', 'Justin Bieber', 35],
['POP INTERNACIONAL', 'Love Yourself', 'Justin Bieber', 39],
['POP INTERNACIONAL', 'Baby', 'Justin Bieber', 30],
['POP INTERNACIONAL', 'What Do You Mean', 'Justin Bieber', 37],

['POP INTERNACIONAL', 'Sugar', 'Maroon 5', 34],
['POP INTERNACIONAL', 'Payphone', 'Maroon 5', 40],
['POP INTERNACIONAL', 'Girls Like You', 'Maroon 5', 36],
['POP INTERNACIONAL', 'Memories', 'Maroon 5', 38],

['POP INTERNACIONAL', 'Cheap Thrills', 'Sia', 34],
['POP INTERNACIONAL', 'Chandelier', 'Sia', 43],

['POP INTERNACIONAL', 'Counting Stars', 'OneRepublic', 37],
['POP INTERNACIONAL', 'Secrets', 'OneRepublic', 40],

['POP INTERNACIONAL', 'Wake Me Up', 'Avicii', 38],
['POP INTERNACIONAL', 'The Nights', 'Avicii', 36],
['POP INTERNACIONAL', 'Levels', 'Avicii', 42],

  // =========================
// BALADAS
// =========================
['BALADAS', 'Corazon partido', 'Alejandro Sanz', 35],
['BALADAS', 'Amiga mia', 'Alejandro Sanz', 42],
['BALADAS', 'Mi soledad y yo', 'Alejandro Sanz', 45],
['BALADAS', 'Y si fuera ella', 'Alejandro Sanz', 47],

['BALADAS', 'Color esperanza', 'Diego Torres', 25],
['BALADAS', 'Tratar de estar mejor', 'Diego Torres', 38],
['BALADAS', 'Sueños', 'Diego Torres', 40],

['BALADAS', 'A Dios le pido', 'Juanes', 33],
['BALADAS', 'Fotografia', 'Juanes y Nelly Furtado', 42],
['BALADAS', 'Volverte a ver', 'Juanes', 38],

['BALADAS', 'Kilometros', 'Sin Bandera', 39],
['BALADAS', 'Entra en mi vida', 'Sin Bandera', 43],
['BALADAS', 'Que lloro', 'Sin Bandera', 45],
['BALADAS', 'Sirena', 'Sin Bandera', 41],

['BALADAS', 'Mientes', 'Camila', 40],
['BALADAS', 'Todo cambio', 'Camila', 38],
['BALADAS', 'Alejate de mi', 'Camila', 44],

['BALADAS', 'A gritos de esperanza', 'Alex Ubago', 39],
['BALADAS', 'Aunque no te pueda ver', 'Alex Ubago', 42],
['BALADAS', 'Sin miedo a nada', 'Alex Ubago y Amaia Montero', 44],

['BALADAS', 'No podras', 'Cristian Castro', 40],
['BALADAS', 'Azul', 'Cristian Castro', 37],
['BALADAS', 'Lloran las rosas', 'Cristian Castro', 45],
['BALADAS', 'Por amarte asi', 'Cristian Castro', 43],

['BALADAS', 'Un siglo sin ti', 'Chayanne', 39],
['BALADAS', 'Dejaria todo', 'Chayanne', 42],
['BALADAS', 'Yo te amo', 'Chayanne', 40],

['BALADAS', 'Mi historia entre tus dedos', 'Gianluca Grignani', 40],
['BALADAS', 'A puro dolor', 'Son By Four', 46],
['BALADAS', 'Vivir lo nuestro', 'Marc Anthony y La India', 52],
['BALADAS', 'Y hubo alguien', 'Marc Anthony', 44],
['BALADAS', 'Ahora quien', 'Marc Anthony', 39],

['BALADAS', 'Someone Like You', 'Adele', 55],
['BALADAS', 'Hello', 'Adele', 48],
['BALADAS', 'Because You Loved Me', 'Celine Dion', 46],
['BALADAS', 'I Will Always Love You', 'Whitney Houston', 60],
['BALADAS', 'Unbreak My Heart', 'Toni Braxton', 46],
['BALADAS', 'Nothing Compares 2 U', 'Sinead OConnor', 48],
['BALADAS', 'Careless Whisper', 'George Michael', 52],

   // =========================
// PELICULAS
// =========================
['PELICULAS', 'My Heart Will Go On (Titanic)', 'Celine Dion', 55],
['PELICULAS', 'Eye of the Tiger (Rocky III)', 'Survivor', 36],
['PELICULAS', 'Take My Breath Away (Top Gun)', 'Berlin', 44],
['PELICULAS', 'Danger Zone (Top Gun)', 'Kenny Loggins', 36],
['PELICULAS', 'Footloose (Footloose)', 'Kenny Loggins', 28],
['PELICULAS', 'Flashdance What a Feeling (Flashdance)', 'Irene Cara', 42],
['PELICULAS', 'Ghostbusters (Ghostbusters)', 'Ray Parker Jr.', 30],
['PELICULAS', 'Stayin Alive (Fiebre de Sabado por la Noche)', 'Bee Gees', 38],
['PELICULAS', 'Night Fever (Fiebre de Sabado por la Noche)', 'Bee Gees', 36],
['PELICULAS', 'I Dont Want to Miss a Thing (Armageddon)', 'Aerosmith', 50],
['PELICULAS', 'Lose Yourself (8 Mile)', 'Eminem', 52],
['PELICULAS', 'Shallow (Nace una Estrella)', 'Lady Gaga y Bradley Cooper', 48],
['PELICULAS', 'Can You Feel the Love Tonight (El Rey Leon)', 'Elton John', 42],
['PELICULAS', 'Circle of Life (El Rey Leon)', 'Elton John', 34],
['PELICULAS', 'Beauty and the Beast (La Bella y la Bestia)', 'Celine Dion y Peabo Bryson', 44],
['PELICULAS', 'A Whole New World (Aladdin)', 'Peabo Bryson y Regina Belle', 43],
['PELICULAS', 'Let It Go (Frozen)', 'Idina Menzel', 38],
['PELICULAS', 'Happy (Mi Villano Favorito 2)', 'Pharrell Williams', 30],
['PELICULAS', 'Everything I Do I Do It for You (Robin Hood Prince of Thieves)', 'Bryan Adams', 48],
['PELICULAS', 'Unchained Melody (Ghost)', 'The Righteous Brothers', 55],
['PELICULAS', 'The Time of My Life (Dirty Dancing)', 'Bill Medley y Jennifer Warnes', 50],
['PELICULAS', 'Holding Out for a Hero (Footloose)', 'Bonnie Tyler', 42],
['PELICULAS', 'Hooked on a Feeling (Guardianes de la Galaxia)', 'Blue Swede', 28],
['PELICULAS', 'Come and Get Your Love (Guardianes de la Galaxia)', 'Redbone', 31],
['PELICULAS', 'See You Again (Rapidos y Furiosos 7)', 'Wiz Khalifa y Charlie Puth', 45],
['PELICULAS', 'Gangstas Paradise (Mentes Peligrosas)', 'Coolio', 38],
['PELICULAS', 'Mrs Robinson (El Graduado)', 'Simon and Garfunkel', 36],
['PELICULAS', 'What Ive Done (Transformers)', 'Linkin Park', 40],
['PELICULAS', 'Accidentally in Love (Shrek 2)', 'Counting Crows', 30],
['PELICULAS', 'Holding Out for a Hero (Shrek 2)', 'Frou Frou', 46],
['PELICULAS', 'Kiss From a Rose (Batman Forever)', 'Seal', 47],
['PELICULAS', 'Against All Odds (Against All Odds)', 'Phil Collins', 43],
['PELICULAS', 'Flash (Flash Gordon)', 'Queen', 32],
['PELICULAS', 'Who Wants to Live Forever (Highlander)', 'Queen', 46],
['PELICULAS', 'Bohemian Rhapsody (Waynes World)', 'Queen', 58],
['PELICULAS', 'Dont You Forget About Me (The Breakfast Club)', 'Simple Minds', 40],
['PELICULAS', 'Falling Slowly (Once)', 'Glen Hansard y Marketa Irglova', 45],
['PELICULAS', 'Writings on the Wall (Spectre)', 'Sam Smith', 48],
['PELICULAS', 'Skyfall (Skyfall)', 'Adele', 40],

   // =========================
// SERIES Y TV
// =========================
['SERIES Y TV', 'Ill Be There For You (Friends)', 'The Rembrandts', 8],
['SERIES Y TV', 'The Simpsons Theme (Los Simpson)', 'Danny Elfman', 12],
['SERIES Y TV', 'Mission Impossible Theme (Mision Imposible)', 'Lalo Schifrin', 14],
['SERIES Y TV', 'Game of Thrones Theme (Game of Thrones)', 'Ramin Djawadi', 18],
['SERIES Y TV', 'Bella Ciao (La Casa de Papel)', 'Manu Pilas', 22],
['SERIES Y TV', 'My Life Is Going On (La Casa de Papel)', 'Cecilia Krull', 28],
['SERIES Y TV', 'Breaking Bad Theme (Breaking Bad)', 'Dave Porter', 8],
['SERIES Y TV', 'The Office Theme (The Office)', 'The Scrantones', 10],
['SERIES Y TV', 'The Pink Panther Theme (La Pantera Rosa)', 'Henry Mancini', 14],
['SERIES Y TV', 'The X Files Theme (Los Expedientes X)', 'Mark Snow', 15],
['SERIES Y TV', 'Hawaii Five O Theme (Hawaii Five O)', 'Morton Stevens', 16],
['SERIES Y TV', 'The A Team Theme (Brigada A)', 'Mike Post', 15],
['SERIES Y TV', 'Knight Rider Theme (El Auto Fantastico)', 'Stu Phillips', 16],
['SERIES Y TV', 'MacGyver Theme (MacGyver)', 'Randy Edelman', 14],
['SERIES Y TV', 'Baywatch Theme (Baywatch)', 'Jimi Jamison', 30],
['SERIES Y TV', 'Smallville Theme (Smallville)', 'Remy Zero', 38],
['SERIES Y TV', 'How You Remind Me (Smallville)', 'Nickelback', 42],
['SERIES Y TV', 'Supernatural Theme (Carry On Wayward Son)', 'Kansas', 58],
['SERIES Y TV', 'The Walking Dead Theme (The Walking Dead)', 'Bear McCreary', 18],
['SERIES Y TV', 'Stranger Things Theme (Stranger Things)', 'Kyle Dixon y Michael Stein', 14],
['SERIES Y TV', 'Narcos Theme (Narcos)', 'Rodrigo Amarante', 24],
['SERIES Y TV', 'The Fresh Prince of Bel Air (El Principe del Rap)', 'DJ Jazzy Jeff y The Fresh Prince', 18],
['SERIES Y TV', 'Dragon Ball Z Cha La Head Cha La (Dragon Ball Z)', 'Hironobu Kageyama', 26],
['SERIES Y TV', 'Pegasus Fantasy (Los Caballeros del Zodiaco)', 'Make Up', 28],
['SERIES Y TV', 'We Are (One Piece)', 'Hiroshi Kitadani', 30],
['SERIES Y TV', 'Pokemon Theme (Pokemon)', 'Jason Paige', 22],
['SERIES Y TV', 'Digimon Theme (Digimon)', 'Paul Gordon', 20],
['SERIES Y TV', 'Scooby Doo Where Are You (Scooby Doo)', 'Larry Marks', 18],
['SERIES Y TV', 'The Flintstones Theme (Los Picapiedras)', 'Hoyt Curtin', 16],
['SERIES Y TV', 'The Jetsons Theme (Los Supersonicos)', 'Hoyt Curtin', 16],
['SERIES Y TV', 'Inspector Gadget Theme (Inspector Gadget)', 'Shuki Levy', 18],
['SERIES Y TV', 'Teenage Mutant Ninja Turtles Theme (Las Tortugas Ninja)', 'Chuck Lorre', 18],
['SERIES Y TV', 'Power Rangers Theme (Power Rangers)', 'Ron Wasserman', 20],
['SERIES Y TV', 'Friends Forever (Full House)', 'Jesse Frederick', 22],
['SERIES Y TV', 'Cheers Theme (Cheers)', 'Gary Portnoy', 25],
['SERIES Y TV', 'DuckTales Theme (Patoaventuras)', 'Jeff Pescetto', 20],
['SERIES Y TV', 'Chip n Dale Rescue Rangers Theme (Chip y Dale)', 'The Jets', 18],
['SERIES Y TV', 'Go Go Power Rangers (Power Rangers)', 'Ron Wasserman', 22],
['SERIES Y TV', 'Darkwing Duck Theme (Darkwing Duck)', 'Steve Nelson', 20],
   // =========================
// DISNEY
// =========================
['DISNEY', 'Hakuna Matata (El Rey Leon)', 'El Rey Leon', 20],
['DISNEY', 'Can You Feel the Love Tonight (El Rey Leon)', 'Elton John', 42],
['DISNEY', 'Circle of Life (El Rey Leon)', 'Elton John', 34],

['DISNEY', 'Un Mundo Ideal (Aladdin)', 'Peabo Bryson y Regina Belle', 43],
['DISNEY', 'A Whole New World (Aladdin)', 'Peabo Bryson y Regina Belle', 43],
['DISNEY', 'Principe Ali (Aladdin)', 'Robin Williams', 32],
['DISNEY', 'No Hay Un Genio Tan Genial (Aladdin)', 'Robin Williams', 30],

['DISNEY', 'Libre Soy (Frozen)', 'Idina Menzel', 38],
['DISNEY', 'Let It Go (Frozen)', 'Idina Menzel', 38],
['DISNEY', 'Por Primera Vez en Años (Frozen)', 'Kristen Bell e Idina Menzel', 35],

['DISNEY', 'Bella y Bestia Son (La Bella y la Bestia)', 'Angela Lansbury', 40],
['DISNEY', 'Beauty and the Beast (La Bella y la Bestia)', 'Celine Dion y Peabo Bryson', 44],

['DISNEY', 'Bajo el Mar (La Sirenita)', 'Samuel E. Wright', 28],
['DISNEY', 'Parte de El (La Sirenita)', 'Jodi Benson', 42],
['DISNEY', 'Besala (La Sirenita)', 'Samuel E. Wright', 36],

['DISNEY', 'Hay un Amigo en Mi (Toy Story)', 'Randy Newman', 25],
['DISNEY', 'Yo Soy Tu Amigo Fiel (Toy Story)', 'Randy Newman', 25],

['DISNEY', 'No Se Habla de Bruno (Encanto)', 'Carolina Gaitan y elenco', 34],
['DISNEY', 'Dos Oruguitas (Encanto)', 'Sebastian Yatra', 42],

['DISNEY', 'Recuerdame (Coco)', 'Carlos Rivera', 38],
['DISNEY', 'Un Poco Loco (Coco)', 'Gael Garcia Bernal', 30],

['DISNEY', 'Colores en el Viento (Pocahontas)', 'Judy Kuhn', 42],
['DISNEY', 'Colors of the Wind (Pocahontas)', 'Vanessa Williams', 44],

['DISNEY', 'Hombres de Accion (Mulan)', 'Donny Osmond', 36],
['DISNEY', 'Reflection (Mulan)', 'Christina Aguilera', 40],

['DISNEY', 'Voy a Ser el Rey Leon (El Rey Leon)', 'Jason Weaver', 28],

['DISNEY', 'Sonrie y Canta (Blancanieves)', 'Adriana Caselotti', 30],

['DISNEY', 'Supercalifragilisticoespialidoso (Mary Poppins)', 'Julie Andrews y Dick Van Dyke', 34],

['DISNEY', 'Eso Es el Amor (El Libro de la Selva)', 'Phil Harris y Bruce Reitherman', 32],

['DISNEY', 'Cruella de Vil (101 Dalmatas)', 'Bill Lee', 35],

['DISNEY', 'When You Wish Upon a Star (Pinocho)', 'Cliff Edwards', 40],

['DISNEY', 'Zero to Hero (Hercules)', 'Lillias White y elenco', 31],
['DISNEY', 'No Importa la Distancia (Hercules)', 'Michael Bolton', 42],

    // =========================
// ELECTRONICA
// =========================
['ELECTRONICA', 'Titanium', 'David Guetta ft. Sia', 45],
['ELECTRONICA', 'Memories', 'David Guetta ft. Kid Cudi', 36],
['ELECTRONICA', 'When Love Takes Over', 'David Guetta ft. Kelly Rowland', 42],
['ELECTRONICA', 'Sexy Bitch', 'David Guetta ft. Akon', 34],
['ELECTRONICA', 'Without You', 'David Guetta ft. Usher', 38],
['ELECTRONICA', 'Play Hard', 'David Guetta ft. Ne-Yo y Akon', 36],

['ELECTRONICA', 'Levels', 'Avicii', 42],
['ELECTRONICA', 'Wake Me Up', 'Avicii', 38],
['ELECTRONICA', 'The Nights', 'Avicii', 36],
['ELECTRONICA', 'Waiting For Love', 'Avicii', 40],
['ELECTRONICA', 'Hey Brother', 'Avicii', 34],

['ELECTRONICA', 'Animals', 'Martin Garrix', 30],
['ELECTRONICA', 'Scared To Be Lonely', 'Martin Garrix y Dua Lipa', 38],
['ELECTRONICA', 'In The Name Of Love', 'Martin Garrix y Bebe Rexha', 40],

['ELECTRONICA', 'Clarity', 'Zedd ft. Foxes', 42],
['ELECTRONICA', 'Stay The Night', 'Zedd ft. Hayley Williams', 38],
['ELECTRONICA', 'The Middle', 'Zedd, Maren Morris y Grey', 35],

['ELECTRONICA', 'Lean On', 'Major Lazer y DJ Snake', 34],
['ELECTRONICA', 'Light It Up', 'Major Lazer', 31],
['ELECTRONICA', 'Cold Water', 'Major Lazer ft. Justin Bieber', 36],

['ELECTRONICA', 'Turn Down For What', 'DJ Snake y Lil Jon', 28],
['ELECTRONICA', 'Taki Taki', 'DJ Snake', 39],
['ELECTRONICA', 'Let Me Love You', 'DJ Snake ft. Justin Bieber', 37],

['ELECTRONICA', 'One More Time', 'Daft Punk', 45],
['ELECTRONICA', 'Get Lucky', 'Daft Punk ft. Pharrell Williams', 38],
['ELECTRONICA', 'Around The World', 'Daft Punk', 42],

['ELECTRONICA', 'Everytime We Touch', 'Cascada', 34],
['ELECTRONICA', 'Evacuate The Dancefloor', 'Cascada', 36],

['ELECTRONICA', 'Stereo Love', 'Edward Maya y Vika Jigulina', 37],
['ELECTRONICA', 'Prayer In C', 'Lilly Wood and The Prick y Robin Schulz', 39],
['ELECTRONICA', 'Sugar', 'Robin Schulz', 34],

['ELECTRONICA', 'Summer', 'Calvin Harris', 36],
['ELECTRONICA', 'Feel So Close', 'Calvin Harris', 34],
['ELECTRONICA', 'Blame', 'Calvin Harris ft. John Newman', 38],
['ELECTRONICA', 'This Is What You Came For', 'Calvin Harris ft. Rihanna', 37],

['ELECTRONICA', 'Rockabye', 'Clean Bandit ft. Sean Paul y Anne-Marie', 38],
['ELECTRONICA', 'Rather Be', 'Clean Bandit ft. Jess Glynne', 36],

['ELECTRONICA', 'Firestone', 'Kygo ft. Conrad Sewell', 40],
['ELECTRONICA', 'Stole The Show', 'Kygo', 38],
// =========================
// MUSICA LATINA
// =========================
['MUSICA LATINA', 'La camisa negra', 'Juanes', 25],
['MUSICA LATINA', 'A Dios le pido', 'Juanes', 33],
['MUSICA LATINA', 'Es por ti', 'Juanes', 40],
['MUSICA LATINA', 'Volverte a ver', 'Juanes', 38],

['MUSICA LATINA', 'Vivir mi vida', 'Marc Anthony', 34],
['MUSICA LATINA', 'Valio la pena', 'Marc Anthony', 37],
['MUSICA LATINA', 'Y hubo alguien', 'Marc Anthony', 44],
['MUSICA LATINA', 'Ahora quien', 'Marc Anthony', 39],

['MUSICA LATINA', 'La vida es un carnaval', 'Celia Cruz', 35],
['MUSICA LATINA', 'Quimbara', 'Celia Cruz', 30],
['MUSICA LATINA', 'La negra tiene tumbao', 'Celia Cruz', 36],

['MUSICA LATINA', 'Suavemente', 'Elvis Crespo', 28],
['MUSICA LATINA', 'Pintame', 'Elvis Crespo', 31],
['MUSICA LATINA', 'Tu sonrisa', 'Elvis Crespo', 35],

['MUSICA LATINA', 'Procura', 'Chichi Peralta', 40],
['MUSICA LATINA', 'Amor narcotico', 'Chichi Peralta', 36],

['MUSICA LATINA', 'La bilirrubina', 'Juan Luis Guerra', 30],
['MUSICA LATINA', 'Ojala que llueva cafe', 'Juan Luis Guerra', 42],
['MUSICA LATINA', 'Burbujas de amor', 'Juan Luis Guerra', 45],
['MUSICA LATINA', 'Bachata rosa', 'Juan Luis Guerra', 40],

['MUSICA LATINA', 'Fruta fresca', 'Carlos Vives', 34],
['MUSICA LATINA', 'La gota fria', 'Carlos Vives', 38],
['MUSICA LATINA', 'Volvi a nacer', 'Carlos Vives', 40],

['MUSICA LATINA', 'Bailamos', 'Enrique Iglesias', 33],
['MUSICA LATINA', 'Hero', 'Enrique Iglesias', 44],
['MUSICA LATINA', 'Escape', 'Enrique Iglesias', 36],

['MUSICA LATINA', 'Livin la vida loca', 'Ricky Martin', 36],
['MUSICA LATINA', 'Maria', 'Ricky Martin', 30],
['MUSICA LATINA', 'La copa de la vida', 'Ricky Martin', 34],
['MUSICA LATINA', 'Vuelve', 'Ricky Martin', 42],

['MUSICA LATINA', 'Rayando el sol', 'Mana', 44],
['MUSICA LATINA', 'Oye mi amor', 'Mana', 36],
['MUSICA LATINA', 'Clavado en un bar', 'Mana', 40],
['MUSICA LATINA', 'Labios compartidos', 'Mana', 39],

['MUSICA LATINA', 'Tabaco y Chanel', 'Bacilos', 38],
['MUSICA LATINA', 'Caraluna', 'Bacilos', 35],

['MUSICA LATINA', 'Bachata en Fukuoka', 'Juan Luis Guerra', 39],
['MUSICA LATINA', 'Obsesion', 'Aventura', 36],
['MUSICA LATINA', 'Mi corazoncito', 'Aventura', 40],
['MUSICA LATINA', 'Dile al amor', 'Aventura', 38],
// =========================
// HITS ACTUALES
// =========================
['HITS ACTUALES', 'Flowers', 'Miley Cyrus', 35],
['HITS ACTUALES', 'Espresso', 'Sabrina Carpenter', 29],
['HITS ACTUALES', 'Please Please Please', 'Sabrina Carpenter', 34],
['HITS ACTUALES', 'Taste', 'Sabrina Carpenter', 31],

['HITS ACTUALES', 'Birds of a Feather', 'Billie Eilish', 38],
['HITS ACTUALES', 'Lunch', 'Billie Eilish', 30],
['HITS ACTUALES', 'What Was I Made For', 'Billie Eilish', 45],

['HITS ACTUALES', 'Die With A Smile', 'Lady Gaga y Bruno Mars', 42],
['HITS ACTUALES', 'APT', 'ROSÉ y Bruno Mars', 24],

['HITS ACTUALES', 'Good Luck Babe', 'Chappell Roan', 37],
['HITS ACTUALES', 'Pink Pony Club', 'Chappell Roan', 40],

['HITS ACTUALES', 'Beautiful Things', 'Benson Boone', 42],
['HITS ACTUALES', 'Slow It Down', 'Benson Boone', 39],

['HITS ACTUALES', 'Lose Control', 'Teddy Swims', 40],
['HITS ACTUALES', 'The Door', 'Teddy Swims', 36],

['HITS ACTUALES', 'Greedy', 'Tate McRae', 31],
['HITS ACTUALES', 'Sports Car', 'Tate McRae', 34],

['HITS ACTUALES', 'Austin', 'Dasha', 32],

['HITS ACTUALES', 'Stick Season', 'Noah Kahan', 42],

['HITS ACTUALES', 'Fortnight', 'Taylor Swift ft. Post Malone', 40],
['HITS ACTUALES', 'Cruel Summer', 'Taylor Swift', 37],

['HITS ACTUALES', 'Houdini', 'Dua Lipa', 34],
['HITS ACTUALES', 'Training Season', 'Dua Lipa', 36],
['HITS ACTUALES', 'Illusion', 'Dua Lipa', 32],

['HITS ACTUALES', 'Paint The Town Red', 'Doja Cat', 35],
['HITS ACTUALES', 'Agora Hills', 'Doja Cat', 40],

['HITS ACTUALES', 'Si Antes Te Hubiera Conocido', 'Karol G', 33],
['HITS ACTUALES', 'Contigo', 'Karol G y Tiesto', 35],

['HITS ACTUALES', 'Perro Negro', 'Bad Bunny y Feid', 34],
['HITS ACTUALES', 'Monaco', 'Bad Bunny', 32],

['HITS ACTUALES', 'Luna', 'Feid y ATL Jacob', 34],
['HITS ACTUALES', 'Classy 101', 'Feid y Young Miko', 31],

['HITS ACTUALES', 'Gata Only', 'FloyyMenor y Cris MJ', 28],
['HITS ACTUALES', 'Una Foto', 'Mesita, Nicki Nicole y Emilia', 31],

['HITS ACTUALES', 'La Original', 'Tini y Emilia', 34],
['HITS ACTUALES', 'Exclusive', 'Emilia', 30],

['HITS ACTUALES', 'Real Gangsta Love', 'Trueno', 36],
['HITS ACTUALES', 'Tranky Funky', 'Trueno', 32],

['HITS ACTUALES', 'Hola Perdida', 'Luck Ra y Khea', 31],
['HITS ACTUALES', 'Que Me Falte Todo', 'Luck Ra y Abel Pintos', 36],

['HITS ACTUALES', 'Si No Es Muy Tarde', 'Emanero', 38],
['HITS ACTUALES', 'Adicto', 'Emanero', 35],

].map(x => ({
    category: x[0],
    title: x[1],
    artist: x[2],
    start: x[3],
    spotify: ''
}));
async function loadConfig() {
    try {
        let r=await fetch('/configuracion?t='+Date.now(), {
            cache:'no-store'
        }
        );
        if(r.ok)config= {
            ...DEFAULT_CONFIG, ...await r.json()
        }
    } catch {
    }
    state.time=Number(config.roundTime) || 30;
    state.team1=config.team1 || 'Equipo 1';
    state.team2=config.team2 || 'Equipo 2';
    document.querySelector('.timerbox').style.display=config.showTimer === false?'none':'';
    document.body.classList.toggle('no-animations', config.animations === false)
}
function library() {
    try {
        let x=JSON.parse(localStorage.getItem('hitmaniaLibrary'));
        return Array.isArray(x) && x.length?x:defaults
    } catch {
        return defaults
    }
}
function categories() {

    const order = [
        'ROCK NACIONAL',
        'REGGAETÓN',
        'PLENA URUGUAYA',
        'HITS DE LOS 80',
        'HITS DE LOS 90',
        'HITS DE LOS 2000',
        'CUMBIA ARGENTINA',
        'CUARTETO',
        'POP INTERNACIONAL',
        'BALADAS',
        'PELÍCULAS',
        'SERIES Y TV',
        'DISNEY',
        'ELECTRÓNICA',
        'MÚSICA LATINA',
        'HITS ACTUALES'
    ];

    const available = new Set(
        library().map(x => x.category)
    );

    return order.filter(cat => available.has(cat));
}
function render() {
    round.textContent='RONDA '+state.round;
    cat.textContent=state.category || 'Sin seleccionar';
    song.textContent=state.song?state.song.title:'Todavía no hay canción';
    artist.textContent=state.song?state.song.artist:'';
    start.textContent=state.song?format(state.song.start):'—';
    timer.textContent=state.time;
    s1.textContent=state.s1;
    s2.textContent=state.s2;
    team1.textContent=state.team1;
    team2.textContent=state.team2
}
async function publish() {
    render();
    state.updatedAt=Date.now();
    state.message=status.textContent || '';
    const snapshot= {
        ...state
    }
    , payload=JSON.stringify(snapshot);
    try {
    localStorage.setItem(STATE_KEY, payload);
    localStorage.setItem(GAME_STATE_KEY, payload);
} catch(e) {
}
    try {
        BC?.postMessage(snapshot)
    } catch(e) {
    }
    try {
        if(tvWindow && !tvWindow.closed)tvWindow.postMessage( {
            type:'HITMANIA_STATE', state:snapshot
        }
        , location.origin)
    } catch(e) {
    }
    try {
        await fetch('/estado?t='+Date.now(), {
            method:'POST', headers: {
                'Content-Type':'application/json', 'Cache-Control':'no-store'
            }
            , body:payload, cache:'no-store'
        }
        )
    } catch(e) {
    }
}
function openTV() {
    tvWindow=window.open('/tv-v3.html?ts='+Date.now(), 'hitmania_tv');
    status.textContent=tvWindow?'Pantalla TV abierta y sincronizando…':'Chrome bloqueó la TV.';
    setTimeout(publish, 250);
    setTimeout(publish, 800);
    setTimeout(publish, 1600)
}
window.addEventListener('message', e => {
    if(e.origin === location.origin && e.data?.type === 'HITMANIA_TV_READY')publish()
}
);
function showResults() {
    let q=quickSearch.value.trim().toLowerCase(), all=library(), list=(q?all.filter(s => (s.title+' '+s.artist+' '+s.category).toLowerCase().includes(q)):all).slice(0, 12);
    results.innerHTML=list.length?list.map(s => `<div class="result" onclick="selectSong(${all.indexOf(s)})"><b>${esc(s.title)}</b><span>${esc(s.artist)} · ${esc(s.category)}</span></div>`).join(''):'<div class="result"><span>No se encontraron canciones</span></div>';
    results.style.display='block'
}
function selectSong(i) {
    state.song=library()[i];
    state.category=state.song.category;
    state.revealed=false;
    quickSearch.value='';
    results.style.display='none';
    status.textContent='Canción seleccionada. Abrila en Spotify.';
    publish()
}
document.addEventListener('click', e => {
    if(!e.target.closest('.searchbox'))results.style.display='none'
}
);
function setupTeams() {
    let a=prompt('Nombre del equipo 1', state.team1), b=prompt('Nombre del equipo 2', state.team2);
    if(a)state.team1=a;
    if(b)state.team2=b;
    publish()
}
let recentCategories = [];
function spin() {
    let c=categories();
    if(!c.length)return;
    let weights = c.map(cat => {
    if (recentCategories.includes(cat)) {
        return 0.25;
    }
    return 1;
});
let totalWeight = weights.reduce((a, b) => a + b, 0);
let randomValue = Math.random() * totalWeight;
let wi = 0;

for (let i = 0; i < c.length; i++) {
    randomValue -= weights[i];

    if (randomValue <= 0) {
        wi = i;
        break;
    }
}
recentCategories.push(c[wi]);

if (recentCategories.length > 3) {
    recentCategories.shift();
}
    state.category=c[wi];
    state.song=null;
    state.revealed=false;
    state.view='wheel';
    state.rouletteId=Date.now();
    state.rouletteCategories=c;
    state.rouletteWinner=state.category;
    const slice=360/c.length, center=wi*slice+slice/2;
    state.rouletteTargetRotation=360*(6+Math.floor(Math.random()*3))+(360-center);
    status.textContent='Ruleta girando en la TV…';
    publish();
    setTimeout(() => {
        state.view='winner';
        status.textContent='Categoría: '+state.category+'. Sorteá o buscá una canción.';
        publish();
        setTimeout(() => {
            state.view='game';
            publish()
        }
        , 4500)
    }
    , 6000)
}
function pick() {
    let pool = state.category
        ? library().filter(x => x.category === state.category)
        : library();

    console.log(state.category, pool.length);

    if (!pool.length) return;

    state.song = pool[Math.floor(Math.random() * pool.length)];
    state.category = state.song.category;
    state.revealed = false;
    status.textContent = 'Canción sorteada. Abrila en Spotify.';
    publish();
}
function spotify() {
    if(!state.song) {
        status.textContent='Primero sorteá o buscá una canción.';
        return
    }
    let url=(state.song.spotify || '').trim();
    let ep=url?'/abrir-spotify?url='+encodeURIComponent(url):'/abrir-spotify?q='+encodeURIComponent(state.song.title+' '+state.song.artist);
    fetch(ep).catch(() => window.open(url || ('https://open.spotify.com/search/'+encodeURIComponent(state.song.title+' '+state.song.artist))))
}
async function sendRound() {
    state.view='game';
    state.revealed=false;
    status.textContent='Enviado a la TV. La respuesta sigue oculta.';
    await publish();
    setTimeout(publish, 300)
}
function toggleTimer() {
    int?pauseTimer():startTimer()
}
function startTimer() {
    if(int || state.time <= 0)return;
    int=setInterval(() => {
        state.time--;
        publish();
        if(state.time <= 0)pauseTimer()
    }
    , 1000);
    publish()
}
function focusSpotify() {
    fetch('/enfocar-spotify', {
        cache:'no-store'
    }
    ).catch(() => {
    }
    );
    status.textContent='Cronómetro detenido. Spotify quedó al frente para pausar la música.'
}
function pauseTimer() {
    clearInterval(int);
    int=null;
    publish();
    focusSpotify()
}
function resetTimer() {
    clearInterval(int);
    int=null;
    state.time=Number(config.roundTime) || 30;
    publish()
}
function reveal() {
    state.revealed=true;
    pauseTimer();
    status.textContent='Respuesta revelada.';
    publish()
}
function nextRound() {
    clearInterval(int);
    int=null;
    state.round++;
    state.category='';
    state.song=null;
    state.time=Number(config.roundTime) || 30;
    state.revealed=false;
    state.view='game';
    status.textContent='Nueva ronda.';
    publish()
}
function score(t, n) {
    let k=t === 1?'s1':'s2';
    state[k]=Math.max(0, state[k]+n);
    publish()
}
function format(s) {
    s=Number(s) || 0;
    return Math.floor(s/60)+':'+String(s%60).padStart(2, '0')
}
function esc(x) {
    return String(x).replace(/[&<>"']/g, m => ( {
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }
    [m]))
}


// ===== Cola reproducible del Juego Clásico =====
let classicPlayQueue = [];
let classicQueueIndex = -1;
const classicQueueChannel = ('BroadcastChannel' in window)
    ? new BroadcastChannel('hitmania-classic-queue')
    : null;

function normalizeClassicPlayQueue(value) {
    if (!Array.isArray(value)) return [];
    return value.filter(item => item && String(item.title || '').trim());
}

async function loadClassicPlayQueue() {
    try {
        const response = await fetch(`/show-queue?t=${Date.now()}`, { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        classicPlayQueue = normalizeClassicPlayQueue(await response.json());
        if (classicQueueIndex >= classicPlayQueue.length) classicQueueIndex = -1;
        renderClassicPlayQueue();
        return true;
    } catch (error) {
        classicPlayQueue = [];
        classicQueueIndex = -1;
        renderClassicPlayQueue();
        status.textContent = 'No se pudo leer la cola. Verificá que HITMANÍA esté abierto con el archivo BAT.';
        console.error('Error leyendo show-queue.json:', error);
        return false;
    }
}

function renderClassicPlayQueue() {
    const listEl = document.getElementById('classicQueueList');
    const progressEl = document.getElementById('classicQueueProgress');
    const barEl = document.getElementById('classicQueueBar');
    const nowEl = document.getElementById('classicQueueNow');
    if (!listEl || !progressEl || !barEl || !nowEl) return;

    const total = classicPlayQueue.length;
    const active = classicQueueIndex >= 0 ? classicQueueIndex + 1 : 0;
    progressEl.textContent = `${active} / ${total}`;
    barEl.style.width = total && active ? `${active / total * 100}%` : '0%';
    nowEl.textContent = classicQueueIndex >= 0 && classicPlayQueue[classicQueueIndex]
        ? `${classicPlayQueue[classicQueueIndex].title} · ${classicPlayQueue[classicQueueIndex].artist}`
        : (total ? `${total} canciones listas para iniciar` : 'Todavía no iniciaste la cola');
    listEl.innerHTML = classicPlayQueue.map((item, index) => `
        <div class="classicQueueMini ${index < classicQueueIndex ? 'done' : ''} ${index === classicQueueIndex ? 'current' : ''}">
            <b>${String(index + 1).padStart(2, '0')}</b>
            <span>${esc(item.title)} · ${esc(item.artist)}</span>
        </div>
    `).join('') || '<div class="classicQueueMini"><span>Prepará la cola desde Studio.</span></div>';
}

function loadClassicQueueSong(index, openSpotify = true) {
    if (!classicPlayQueue.length) {
        status.textContent = 'La cola clásica está vacía. Preparala desde Studio.';
        return;
    }
    index = Math.max(0, Math.min(classicPlayQueue.length - 1, index));
    classicQueueIndex = index;
    const item = classicPlayQueue[index];
    state.song = { ...item };
    state.category = item.category || '';
    state.revealed = false;
    state.view = 'game';
    state.time = Number(config.roundTime) || 30;
    status.textContent = `Cola clásica: ${index + 1} de ${classicPlayQueue.length}. ${item.title}`;
    renderClassicPlayQueue();
    publish();
    if (openSpotify) spotify();
}

async function startClassicQueue() {
    const loaded = await loadClassicPlayQueue();
    if (!loaded || !classicPlayQueue.length) {
        status.textContent = 'La cola clásica está vacía. Preparala desde Studio y volvé a intentarlo.';
        return;
    }
    loadClassicQueueSong(0, true);
}

async function nextClassicQueue() {
    if (!classicPlayQueue.length) await loadClassicPlayQueue();
    if (!classicPlayQueue.length) {
        status.textContent = 'La cola clásica está vacía.';
        return;
    }
    const next = classicQueueIndex < 0 ? 0 : classicQueueIndex + 1;
    if (next >= classicPlayQueue.length) {
        status.textContent = '🎉 Terminaste la Cola del Juego Clásico.';
        renderClassicPlayQueue();
        return;
    }
    loadClassicQueueSong(next, true);
}

async function previousClassicQueue() {
    if (!classicPlayQueue.length) await loadClassicPlayQueue();
    if (!classicPlayQueue.length) {
        status.textContent = 'La cola clásica está vacía.';
        return;
    }
    loadClassicQueueSong(classicQueueIndex <= 0 ? 0 : classicQueueIndex - 1, true);
}

classicQueueChannel?.addEventListener('message', event => {
    if (event.data?.type === 'CLASSIC_QUEUE_UPDATED') {
        classicPlayQueue = normalizeClassicPlayQueue(event.data.queue);
        if (classicQueueIndex >= classicPlayQueue.length) classicQueueIndex = -1;
        renderClassicPlayQueue();
    }
});

loadClassicPlayQueue();
window.addEventListener('focus', loadClassicPlayQueue);
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) loadClassicPlayQueue();
});


loadConfig().then(async () => {

    try {
        const response = await fetch('/estado?t=' + Date.now(), {
            method: 'GET',
            cache: 'no-store'
        });

        if (response.ok) {
            const savedState = await response.json();

            if (typeof savedState.s1 === 'number') {
                state.s1 = savedState.s1;
            }

            if (typeof savedState.s2 === 'number') {
                state.s2 = savedState.s2;
            }
        }
    } catch(e) {
    }

    render();
    publish();
});