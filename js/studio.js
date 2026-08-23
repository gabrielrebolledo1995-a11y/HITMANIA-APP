let kLibrary=[], kEditing=null, preview=null, previewReady=false;
const defaults = [

    // =========================
// ROCK NACIONAL
// =========================
['ROCK NACIONAL', 'Ya no sé qué hacer conmigo', 'El Cuarteto de Nos', 0],
['ROCK NACIONAL', 'Yendo a la casa de Damián', 'El Cuarteto de Nos', 0],
['ROCK NACIONAL', 'Lo malo de ser bueno', 'El Cuarteto de Nos', 0],
['ROCK NACIONAL', 'Enamorado tuyo', 'El Cuarteto de Nos', 0],
['ROCK NACIONAL', 'Cuando sea grande', 'El Cuarteto de Nos', 0],
['ROCK NACIONAL', 'El hijo de Hernández', 'El Cuarteto de Nos', 0],
['ROCK NACIONAL', 'Miguel gritar', 'El Cuarteto de Nos', 0],
['ROCK NACIONAL', 'Roberto', 'El Cuarteto de Nos', 0],

['ROCK NACIONAL', 'Chau', 'No Te Va Gustar', 0],
['ROCK NACIONAL', 'A las nueve', 'No Te Va Gustar', 0],
['ROCK NACIONAL', 'Ese maldito momento', 'No Te Va Gustar', 0],
['ROCK NACIONAL', 'Cero a la izquierda', 'No Te Va Gustar', 0],
['ROCK NACIONAL', 'Verte reír', 'No Te Va Gustar', 0],
['ROCK NACIONAL', 'Al vacío', 'No Te Va Gustar', 0],
['ROCK NACIONAL', 'Fuera de control', 'No Te Va Gustar', 0],
['ROCK NACIONAL', 'No era cierto', 'No Te Va Gustar', 0],

['ROCK NACIONAL', 'Zafar', 'La Vela Puerca', 0],
['ROCK NACIONAL', 'El viejo', 'La Vela Puerca', 0],
['ROCK NACIONAL', 'Va a escampar', 'La Vela Puerca', 0],
['ROCK NACIONAL', 'José sabía', 'La Vela Puerca', 0],
['ROCK NACIONAL', 'Por la ciudad', 'La Vela Puerca', 0],
['ROCK NACIONAL', 'Llenos de magia', 'La Vela Puerca', 0],
['ROCK NACIONAL', 'De atar', 'La Vela Puerca', 0],
['ROCK NACIONAL', 'Mi semilla', 'La Vela Puerca', 0],

['ROCK NACIONAL', 'Amándote', 'Jaime Roos', 0],
['ROCK NACIONAL', 'Brindis por Pierrot', 'Jaime Roos', 0],
['ROCK NACIONAL', 'A redoblar', 'Rumbo', 0],
['ROCK NACIONAL', 'Vuela a mi galaxia', 'Buitres', 0],
['ROCK NACIONAL', 'Una noche', 'Buitres', 0],
['ROCK NACIONAL', 'Todo lo contrario', 'Buitres', 0],
['ROCK NACIONAL', 'El alma en dos', 'La Trampa', 0],
['ROCK NACIONAL', 'Caída libre', 'La Trampa', 0],
['ROCK NACIONAL', 'Nada', 'Once Tiros', 0],
['ROCK NACIONAL', 'Maldición', 'Once Tiros', 0],

['ROCK NACIONAL', 'Ji ji ji', 'Patricio Rey y sus Redonditos de Ricota', 0],
['ROCK NACIONAL', 'El farolito', 'Los Piojos', 0],
['ROCK NACIONAL', 'Como Alí', 'Los Piojos', 0],
['ROCK NACIONAL', 'El Sensei', 'Las Pastillas del Abuelo', 0],
['ROCK NACIONAL', 'El salmón', 'Andrés Calamaro', 0],
['ROCK NACIONAL', 'Spaghetti del rock', 'Divididos', 0],
['ROCK NACIONAL', 'El 38', 'Divididos', 0],
['ROCK NACIONAL', 'Irresponsables', 'Babasónicos', 0],
['ROCK NACIONAL', 'Putita', 'Babasónicos', 0],
['ROCK NACIONAL', 'Sr. Cobranza', 'Bersuit Vergarabat', 0],
['ROCK NACIONAL', 'Un pacto', 'Bersuit Vergarabat', 0],
['ROCK NACIONAL', 'Está saliendo el sol', 'Intoxicados', 0],
['ROCK NACIONAL', 'Fuego', 'Intoxicados', 0],
['ROCK NACIONAL', 'Me gustas mucho', 'Viejas Locas', 0],
['ROCK NACIONAL', 'Una nueva noche fría', 'Callejeros', 0],
['ROCK NACIONAL', 'Prohibido', 'Callejeros', 0],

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
['REGGAETÓN', 'Dale Don Dale', 'Don Omar', 0],
['REGGAETÓN', 'Salió el Sol', 'Don Omar', 0],
['REGGAETÓN', 'Danza Kuduro', 'Don Omar ft. Lucenzo', 0],
['REGGAETÓN', 'Virtual Diva', 'Don Omar', 0],

['REGGAETÓN', 'Pam Pam', 'Wisin & Yandel', 0],
['REGGAETÓN', 'Sexy Movimiento', 'Wisin & Yandel', 0],
['REGGAETÓN', 'Abusadora', 'Wisin & Yandel', 0],
['REGGAETÓN', 'Algo Me Gusta de Ti', 'Wisin & Yandel ft. Chris Brown & T-Pain', 0],

['REGGAETÓN', 'Rompe', 'Daddy Yankee', 0],
['REGGAETÓN', 'Lo Que Pasó, Pasó', 'Daddy Yankee', 0],
['REGGAETÓN', 'Ella Me Levantó', 'Daddy Yankee', 0],
['REGGAETÓN', 'Llamado de Emergencia', 'Daddy Yankee', 0],

['REGGAETÓN', 'Travesuras', 'Nicky Jam', 0],
['REGGAETÓN', 'Hasta el Amanecer', 'Nicky Jam', 0],
['REGGAETÓN', 'El Perdón', 'Nicky Jam & Enrique Iglesias', 0],

['REGGAETÓN', 'Mayor Que Yo', 'Luny Tunes & Baby Ranks', 0],
['REGGAETÓN', 'Noche de Sexo', 'Wisin & Yandel ft. Romeo Santos', 0],
['REGGAETÓN', 'Ven Báilalo', 'Angel & Khriz', 0],
['REGGAETÓN', 'Down', 'R.K.M & Ken-Y', 0],
['REGGAETÓN', 'Te Regalo Amores', 'R.K.M & Ken-Y', 0],
['REGGAETÓN', '5 Letras', 'Alexis & Fido', 0],
['REGGAETÓN', 'Soy Igual Que Tú', 'Alexis & Fido', 0],
['REGGAETÓN', 'Siente el Boom', 'Tito El Bambino ft. Randy', 0],
['REGGAETÓN', 'Caile', 'Tito El Bambino', 0],
['REGGAETÓN', 'Pa’ Que Retozen', 'Tego Calderón', 0],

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
['PLENA URUGUAYA', 'Todo comenzó bailando', 'Márama', 0],
['PLENA URUGUAYA', 'Nena', 'Márama', 0],
['PLENA URUGUAYA', 'Bronceado', 'Márama', 0],
['PLENA URUGUAYA', 'Era tranquila', 'Márama', 0],
['PLENA URUGUAYA', 'No te vayas', 'Márama', 0],

['PLENA URUGUAYA', 'Cuando se pone a bailar', 'Rombai', 0],
['PLENA URUGUAYA', 'Curiosidad', 'Rombai', 0],
['PLENA URUGUAYA', 'Yo también', 'Rombai', 0],
['PLENA URUGUAYA', 'Adiós', 'Rombai', 0],

['PLENA URUGUAYA', 'Hechicera', 'Lucas Sugo', 0],
['PLENA URUGUAYA', 'Nudo en la garganta', 'Lucas Sugo', 0],
['PLENA URUGUAYA', 'Llora mi corazón', 'Lucas Sugo', 0],

['PLENA URUGUAYA', 'Mayonesa', 'Chocolate', 0],
['PLENA URUGUAYA', 'Cariñito', 'Chocolate', 0],

['PLENA URUGUAYA', 'Comadre, compadre', 'Los Fatales', 0],
['PLENA URUGUAYA', 'Bicho bicho', 'Los Fatales', 0],
['PLENA URUGUAYA', 'Pizza muzarella', 'Los Fatales', 0],

['PLENA URUGUAYA', 'La ventanita', 'Sombras', 0],
['PLENA URUGUAYA', 'Agüita', 'Karibe con K', 0],
['PLENA URUGUAYA', 'Polvo de estrellas', 'Karibe con K', 0],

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
['HITS DE LOS 80', 'Take on Me', 'a-ha', 0],
['HITS DE LOS 80', 'Girls Just Want to Have Fun', 'Cyndi Lauper', 0],
['HITS DE LOS 80', 'Wake Me Up Before You Go-Go', 'Wham!', 0],
['HITS DE LOS 80', 'Footloose', 'Kenny Loggins', 0],
['HITS DE LOS 80', 'Maniac', 'Michael Sembello', 0],

['HITS DE LOS 80', 'Like a Prayer', 'Madonna', 0],
['HITS DE LOS 80', 'Material Girl', 'Madonna', 0],
['HITS DE LOS 80', 'La Isla Bonita', 'Madonna', 0],

['HITS DE LOS 80', 'Billie Jean', 'Michael Jackson', 0],
['HITS DE LOS 80', 'Beat It', 'Michael Jackson', 0],
['HITS DE LOS 80', 'Bad', 'Michael Jackson', 0],

['HITS DE LOS 80', 'The Final Countdown', 'Europe', 0],
['HITS DE LOS 80', 'Eye of the Tiger', 'Survivor', 0],
['HITS DE LOS 80', 'You Give Love a Bad Name', 'Bon Jovi', 0],

['HITS DE LOS 80', 'Sweet Child O’ Mine', 'Guns N’ Roses', 0],
['HITS DE LOS 80', 'Another One Bites the Dust', 'Queen', 0],
['HITS DE LOS 80', 'I Want to Break Free', 'Queen', 0],

['HITS DE LOS 80', 'Every Breath You Take', 'The Police', 0],
['HITS DE LOS 80', 'With or Without You', 'U2', 0],
['HITS DE LOS 80', 'Another Day in Paradise', 'Phil Collins', 0],

['HITS DE LOS 80', 'Heaven Is a Place on Earth', 'Belinda Carlisle', 0],
['HITS DE LOS 80', 'Walking on Sunshine', 'Katrina and the Waves', 0],
['HITS DE LOS 80', 'You Spin Me Round (Like a Record)', 'Dead or Alive', 0],

['HITS DE LOS 80', 'Never Gonna Give You Up', 'Rick Astley', 0],
['HITS DE LOS 80', 'What a Feeling', 'Irene Cara', 0],
['HITS DE LOS 80', 'I Think We’re Alone Now', 'Tiffany', 0],
['HITS DE LOS 80', 'Nothing’s Gonna Stop Us Now', 'Starship', 0],
['HITS DE LOS 80', 'I’m So Excited', 'The Pointer Sisters', 0],
['HITS DE LOS 80', 'The Power of Love', 'Huey Lewis and the News', 0],
['HITS DE LOS 80', 'Don’t You (Forget About Me)', 'Simple Minds', 0],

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
['HITS DE LOS 90', 'I Want It That Way', 'Backstreet Boys', 0],
['HITS DE LOS 90', 'Everybody (Backstreet’s Back)', 'Backstreet Boys', 0],
['HITS DE LOS 90', '...Baby One More Time', 'Britney Spears', 0],
['HITS DE LOS 90', 'Wannabe', 'Spice Girls', 0],
['HITS DE LOS 90', 'Stop', 'Spice Girls', 0],

['HITS DE LOS 90', 'What Is Love', 'Haddaway', 0],
['HITS DE LOS 90', 'Rhythm Is a Dancer', 'Snap!', 0],
['HITS DE LOS 90', 'Be My Lover', 'La Bouche', 0],
['HITS DE LOS 90', 'Barbie Girl', 'Aqua', 0],
['HITS DE LOS 90', 'Blue (Da Ba Dee)', 'Eiffel 65', 0],

['HITS DE LOS 90', 'Macarena', 'Los del Río', 0],
['HITS DE LOS 90', 'Mambo No. 5', 'Lou Bega', 0],
['HITS DE LOS 90', 'Livin’ la Vida Loca', 'Ricky Martin', 0],
['HITS DE LOS 90', 'María', 'Ricky Martin', 0],
['HITS DE LOS 90', 'Bailamos', 'Enrique Iglesias', 0],

['HITS DE LOS 90', 'Believe', 'Cher', 0],
['HITS DE LOS 90', 'Genie in a Bottle', 'Christina Aguilera', 0],
['HITS DE LOS 90', 'Man! I Feel Like a Woman!', 'Shania Twain', 0],
['HITS DE LOS 90', 'Torn', 'Natalie Imbruglia', 0],
['HITS DE LOS 90', 'Kiss Me', 'Sixpence None the Richer', 0],

['HITS DE LOS 90', 'Losing My Religion', 'R.E.M.', 0],
['HITS DE LOS 90', 'Zombie', 'The Cranberries', 0],
['HITS DE LOS 90', 'Smells Like Teen Spirit', 'Nirvana', 0],
['HITS DE LOS 90', 'Wonderwall', 'Oasis', 0],
['HITS DE LOS 90', 'Song 2', 'Blur', 0],

['HITS DE LOS 90', 'Under the Bridge', 'Red Hot Chili Peppers', 0],
['HITS DE LOS 90', 'Nothing Else Matters', 'Metallica', 0],
['HITS DE LOS 90', 'November Rain', 'Guns N’ Roses', 0],
['HITS DE LOS 90', 'I Don’t Want to Miss a Thing', 'Aerosmith', 0],

['HITS DE LOS 90', 'I Will Always Love You', 'Whitney Houston', 0],
['HITS DE LOS 90', 'My Heart Will Go On', 'Celine Dion', 0],
['HITS DE LOS 90', 'I’ll Make Love to You', 'Boyz II Men', 0],
['HITS DE LOS 90', 'Killing Me Softly', 'Fugees', 0],

['HITS DE LOS 90', 'Ice Ice Baby', 'Vanilla Ice', 0],
['HITS DE LOS 90', 'U Can’t Touch This', 'MC Hammer', 0],
['HITS DE LOS 90', 'Jump Around', 'House of Pain', 0],

['HITS DE LOS 90', 'All That She Wants', 'Ace of Base', 0],
['HITS DE LOS 90', 'The Sign', 'Ace of Base', 0],
['HITS DE LOS 90', 'Mr. Vain', 'Culture Beat', 0],
['HITS DE LOS 90', 'Freed from Desire', 'Gala', 0],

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
['HITS DE LOS 2000', 'Poker Face', 'Lady Gaga', 0],
['HITS DE LOS 2000', 'Just Dance', 'Lady Gaga', 0],
['HITS DE LOS 2000', 'Bad Romance', 'Lady Gaga', 0],

['HITS DE LOS 2000', 'Oops!... I Did It Again', 'Britney Spears', 0],
['HITS DE LOS 2000', 'Toxic', 'Britney Spears', 0],
['HITS DE LOS 2000', 'Womanizer', 'Britney Spears', 0],

['HITS DE LOS 2000', 'Umbrella', 'Rihanna', 0],
['HITS DE LOS 2000', 'Don’t Stop the Music', 'Rihanna', 0],
['HITS DE LOS 2000', 'Disturbia', 'Rihanna', 0],

['HITS DE LOS 2000', 'Crazy in Love', 'Beyoncé', 0],
['HITS DE LOS 2000', 'Single Ladies (Put a Ring on It)', 'Beyoncé', 0],
['HITS DE LOS 2000', 'Beautiful Liar', 'Beyoncé & Shakira', 0],

['HITS DE LOS 2000', 'Hips Don’t Lie', 'Shakira', 0],
['HITS DE LOS 2000', 'Whenever, Wherever', 'Shakira', 0],
['HITS DE LOS 2000', 'La Tortura', 'Shakira ft. Alejandro Sanz', 0],

['HITS DE LOS 2000', 'I Gotta Feeling', 'The Black Eyed Peas', 0],
['HITS DE LOS 2000', 'Boom Boom Pow', 'The Black Eyed Peas', 0],
['HITS DE LOS 2000', 'Pump It', 'The Black Eyed Peas', 0],
['HITS DE LOS 2000', 'Where Is the Love?', 'The Black Eyed Peas', 0],

['HITS DE LOS 2000', 'Complicated', 'Avril Lavigne', 0],
['HITS DE LOS 2000', 'Sk8er Boi', 'Avril Lavigne', 0],
['HITS DE LOS 2000', 'Girlfriend', 'Avril Lavigne', 0],

['HITS DE LOS 2000', 'Hot N Cold', 'Katy Perry', 0],
['HITS DE LOS 2000', 'I Kissed a Girl', 'Katy Perry', 0],

['HITS DE LOS 2000', 'Beautiful', 'Christina Aguilera', 0],
['HITS DE LOS 2000', 'Lady Marmalade', 'Christina Aguilera, Lil’ Kim, Mýa & Pink', 0],

['HITS DE LOS 2000', 'Yeah!', 'Usher ft. Lil Jon & Ludacris', 0],
['HITS DE LOS 2000', 'Low', 'Flo Rida ft. T-Pain', 0],
['HITS DE LOS 2000', 'Temperature', 'Sean Paul', 0],
['HITS DE LOS 2000', 'Get Busy', 'Sean Paul', 0],

['HITS DE LOS 2000', 'Hey Ya!', 'Outkast', 0],
['HITS DE LOS 2000', 'Crazy', 'Gnarls Barkley', 0],
['HITS DE LOS 2000', 'The Ketchup Song (Aserejé)', 'Las Ketchup', 0],

['HITS DE LOS 2000', 'Dragostea Din Tei', 'O-Zone', 0],
['HITS DE LOS 2000', 'Whenever, Wherever', 'Shakira', 0],

['HITS DE LOS 2000', 'In the End', 'Linkin Park', 0],
['HITS DE LOS 2000', 'Numb', 'Linkin Park', 0],
['HITS DE LOS 2000', 'Bring Me to Life', 'Evanescence', 0],

['HITS DE LOS 2000', 'Boulevard of Broken Dreams', 'Green Day', 0],
['HITS DE LOS 2000', 'American Idiot', 'Green Day', 0],

['HITS DE LOS 2000', 'Seven Nation Army', 'The White Stripes', 0],
['HITS DE LOS 2000', 'Clocks', 'Coldplay', 0],
['HITS DE LOS 2000', 'Viva la Vida', 'Coldplay', 0],

['HITS DE LOS 2000', 'This Love', 'Maroon 5', 0],
['HITS DE LOS 2000', 'She Will Be Loved', 'Maroon 5', 0],

['HITS DE LOS 2000', 'Beautiful Soul', 'Jesse McCartney', 0],
['HITS DE LOS 2000', 'You’re Beautiful', 'James Blunt', 0],
['HITS DE LOS 2000', 'Apologize', 'Timbaland ft. OneRepublic', 0],

['HITS DE LOS 2000', 'SexyBack', 'Justin Timberlake', 0],
['HITS DE LOS 2000', 'Cry Me a River', 'Justin Timberlake', 0],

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
// =====================================================
// CUMBIA ARGENTINA - CLÁSICOS QUE NO PUEDEN FALTAR
// =====================================================

['CUMBIA ARGENTINA', 'Yo tomo', 'Amar Azul', 0],
['CUMBIA ARGENTINA', 'Yo me enamoré', 'Amar Azul', 0],
['CUMBIA ARGENTINA', 'Cumbia nena', 'Amar Azul', 0],

['CUMBIA ARGENTINA', 'La danza de los mirlos', 'Damas Gratis', 0],
['CUMBIA ARGENTINA', 'Se te ve la tanga', 'Damas Gratis', 0],
['CUMBIA ARGENTINA', 'Los dueños del pabellón', 'Damas Gratis', 0],
['CUMBIA ARGENTINA', 'Laura', 'Damas Gratis', 0],
['CUMBIA ARGENTINA', 'No te creas tan importante', 'Damas Gratis', 0],

['CUMBIA ARGENTINA', 'La cumbia de los trapos', 'Yerba Brava', 0],
['CUMBIA ARGENTINA', 'Pibe cantina', 'Yerba Brava', 0],

['CUMBIA ARGENTINA', 'Duraznito', 'Pibes Chorros', 0],
['CUMBIA ARGENTINA', 'Andrea', 'Pibes Chorros', 0],
['CUMBIA ARGENTINA', 'Sentimiento villero', 'Pibes Chorros', 0],

['CUMBIA ARGENTINA', 'Una calle nos separa', 'Néstor en Bloque', 0],
['CUMBIA ARGENTINA', 'Mi único amor', 'Néstor en Bloque', 0],

['CUMBIA ARGENTINA', 'Muchacha triste', 'Los Fantasmas del Caribe', 0],
['CUMBIA ARGENTINA', 'Amores como el nuestro', 'Los Charros', 0],
['CUMBIA ARGENTINA', 'Como una flor', 'Los Charros', 0],

['CUMBIA ARGENTINA', 'Tonta', 'Commanche', 0],
['CUMBIA ARGENTINA', 'No me digas adiós', 'Commanche', 0],

['CUMBIA ARGENTINA', 'Corazón mentiroso', 'Karina', 0],
['CUMBIA ARGENTINA', 'Con la misma moneda', 'Karina', 0],
['CUMBIA ARGENTINA', 'Fuera', 'Karina', 0],


// =====================================================
// EL POLACO
// =====================================================

['CUMBIA ARGENTINA', 'Deja de llorar', 'El Polaco', 0],
['CUMBIA ARGENTINA', 'Te conocí', 'El Polaco', 0],
['CUMBIA ARGENTINA', 'Ayer te vi', 'El Polaco', 0],
['CUMBIA ARGENTINA', 'Sola otra vez', 'El Polaco', 0],
['CUMBIA ARGENTINA', 'Me quedo sin ti', 'El Polaco', 0],


// =====================================================
// LA CHAMPIONS LIGA - ÉPOCA DEL LICEO TOTAL
// =====================================================

['CUMBIA ARGENTINA', 'Dime si eres feliz', 'La Champions Liga', 0],
['CUMBIA ARGENTINA', 'El amor de mi vida', 'La Champions Liga', 0],
['CUMBIA ARGENTINA', 'Yo que te amé', 'La Champions Liga', 0],
['CUMBIA ARGENTINA', 'Por qué te vas', 'La Champions Liga', 0],
['CUMBIA ARGENTINA', 'Si supieras', 'La Champions Liga', 0],


// =====================================================
// CUMBIA ROMÁNTICA / 2000s
// =====================================================

['CUMBIA ARGENTINA', 'Después de ti', 'Leo Mattioli', 0],
['CUMBIA ARGENTINA', 'Llorarás más de diez veces', 'Leo Mattioli', 0],
['CUMBIA ARGENTINA', 'Con él no soportas', 'Leo Mattioli', 0],

['CUMBIA ARGENTINA', 'Una ráfaga de amor', 'Ráfaga', 0],
['CUMBIA ARGENTINA', 'Agüita', 'Ráfaga', 0],
['CUMBIA ARGENTINA', 'Una cerveza', 'Ráfaga', 0],

['CUMBIA ARGENTINA', 'El embrujo', 'Los Palmeras', 0],
['CUMBIA ARGENTINA', 'Olvídala', 'Los Palmeras', 0],
['CUMBIA ARGENTINA', 'Soy sabalero', 'Los Palmeras', 0],

['CUMBIA ARGENTINA', 'Nunca me faltes', 'Antonio Ríos', 0],
['CUMBIA ARGENTINA', 'Yo me estoy enamorando', 'Antonio Ríos', 0],

['CUMBIA ARGENTINA', 'Sabes', 'La Nueva Luna', 0],
['CUMBIA ARGENTINA', 'Y ahora te vas', 'La Nueva Luna', 0],

['CUMBIA ARGENTINA', 'No podré olvidarme', 'La Base', 0],
['CUMBIA ARGENTINA', 'Muchacha sola', 'La Base', 0],

['CUMBIA ARGENTINA', 'Alma blanca', 'Meta Guacha', 0],


// =====================================================
// MÁS NUEVAS / PARA MEZCLAR GENERACIONES
// =====================================================

['CUMBIA ARGENTINA', 'Adiós amor', 'Ke Personajes', 0],
['CUMBIA ARGENTINA', 'Pobre corazón', 'Ke Personajes', 0],
['CUMBIA ARGENTINA', 'Ya no vuelvas', 'La K’onga, Luck Ra & Ke Personajes', 0],

['CUMBIA ARGENTINA', 'Universo paralelo', 'La K’onga & Nahuel Pennisi', 0],
['CUMBIA ARGENTINA', 'Te mentiría', 'Luck Ra', 0],
['CUMBIA ARGENTINA', 'Hola perdida', 'Luck Ra & KHEA', 0],

['CUMBIA ARGENTINA', 'Un Finde', 'Big One, FMK & Ke Personajes', 0],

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
// =====================================================
// CUARTETO - MUY FÁCILES / IMPRESCINDIBLES
// =====================================================

['CUARTETO', 'Ocho cuarenta', 'Rodrigo', 0],
['CUARTETO', 'Amor clasificado', 'Rodrigo', 0],
['CUARTETO', 'Cómo olvidarla', 'Rodrigo', 0],
['CUARTETO', 'Fuego y pasión', 'Rodrigo', 0],
['CUARTETO', 'Qué ironía', 'Rodrigo', 0],

['CUARTETO', 'Beso a beso', 'La Mona Jiménez', 0],
['CUARTETO', 'Quién se ha tomado todo el vino', 'La Mona Jiménez', 0],
['CUARTETO', 'Ramito de violetas', 'La Mona Jiménez', 0],

['CUARTETO', 'Intento', 'Ulises Bueno', 0],
['CUARTETO', 'Dale vieja dale', 'Ulises Bueno', 0],
['CUARTETO', 'Ahora mírame', 'Ulises Bueno', 0],
['CUARTETO', 'Gabriela', 'Ulises Bueno', 0],

['CUARTETO', 'Universo paralelo', 'La K’onga & Nahuel Pennisi', 0],
['CUARTETO', 'El mismo aire', 'La K’onga', 0],
['CUARTETO', 'La cabaña', 'La K’onga', 0],

['CUARTETO', 'Te mentiría', 'Luck Ra', 0],
['CUARTETO', 'La morocha', 'Luck Ra & BM', 0],
['CUARTETO', 'Hola perdida', 'Luck Ra & KHEA', 0],

['CUARTETO', 'Mil preguntas', 'Q’ Lokura', 0],
['CUARTETO', 'Me duele tu nombre', 'Q’ Lokura', 0],

['CUARTETO', 'Qué sed', 'Luck Ra & Ulises Bueno', 0],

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
// =====================================================
// POP INTERNACIONAL - MUY FÁCILES / IMPRESCINDIBLES
// =====================================================

['POP INTERNACIONAL', 'Uptown Funk', 'Mark Ronson ft. Bruno Mars', 0],
['POP INTERNACIONAL', 'Just Give Me a Reason', 'P!nk ft. Nate Ruess', 0],
['POP INTERNACIONAL', 'Try', 'P!nk', 0],
['POP INTERNACIONAL', 'Raise Your Glass', 'P!nk', 0],

['POP INTERNACIONAL', 'Diamonds', 'Rihanna', 0],
['POP INTERNACIONAL', 'We Found Love', 'Rihanna ft. Calvin Harris', 0],
['POP INTERNACIONAL', 'Only Girl (In the World)', 'Rihanna', 0],

['POP INTERNACIONAL', 'Born This Way', 'Lady Gaga', 0],
['POP INTERNACIONAL', 'Alejandro', 'Lady Gaga', 0],
['POP INTERNACIONAL', 'Paparazzi', 'Lady Gaga', 0],

['POP INTERNACIONAL', 'Halo', 'Beyoncé', 0],
['POP INTERNACIONAL', 'If I Were a Boy', 'Beyoncé', 0],

['POP INTERNACIONAL', 'Levitating', 'Dua Lipa', 0],
['POP INTERNACIONAL', 'New Rules', 'Dua Lipa', 0],
['POP INTERNACIONAL', 'Don’t Start Now', 'Dua Lipa', 0],

['POP INTERNACIONAL', 'Flowers', 'Miley Cyrus', 0],
['POP INTERNACIONAL', 'Wrecking Ball', 'Miley Cyrus', 0],
['POP INTERNACIONAL', 'Party in the U.S.A.', 'Miley Cyrus', 0],

['POP INTERNACIONAL', 'What Makes You Beautiful', 'One Direction', 0],
['POP INTERNACIONAL', 'Story of My Life', 'One Direction', 0],

['POP INTERNACIONAL', 'Call Me Maybe', 'Carly Rae Jepsen', 0],
['POP INTERNACIONAL', 'TiK ToK', 'Kesha', 0],
['POP INTERNACIONAL', 'Price Tag', 'Jessie J', 0],

['POP INTERNACIONAL', 'Dance Monkey', 'Tones and I', 0],
['POP INTERNACIONAL', 'Havana', 'Camila Cabello', 0],
['POP INTERNACIONAL', 'Señorita', 'Shawn Mendes & Camila Cabello', 0],

['POP INTERNACIONAL', 'Bad Guy', 'Billie Eilish', 0],
['POP INTERNACIONAL', 'As It Was', 'Harry Styles', 0],

['POP INTERNACIONAL', 'Blinding Lights', 'The Weeknd', 0],
['POP INTERNACIONAL', 'Save Your Tears', 'The Weeknd', 0],

['POP INTERNACIONAL', 'Get Lucky', 'Daft Punk ft. Pharrell Williams', 0],
['POP INTERNACIONAL', 'Moves Like Jagger', 'Maroon 5 ft. Christina Aguilera', 0],

['POP INTERNACIONAL', 'Timber', 'Pitbull ft. Kesha', 0],
['POP INTERNACIONAL', 'Give Me Everything', 'Pitbull ft. Ne-Yo, Afrojack & Nayer', 0],

['POP INTERNACIONAL', 'Dynamite', 'Taio Cruz', 0],
['POP INTERNACIONAL', 'Party Rock Anthem', 'LMFAO', 0],
['POP INTERNACIONAL', 'Sexy and I Know It', 'LMFAO', 0],

['POP INTERNACIONAL', 'Stereo Love', 'Edward Maya & Vika Jigulina', 0],
['POP INTERNACIONAL', 'On the Floor', 'Jennifer Lopez ft. Pitbull', 0],

['POP INTERNACIONAL', 'I’m Yours', 'Jason Mraz', 0],
['POP INTERNACIONAL', 'A Thousand Miles', 'Vanessa Carlton', 0],
['POP INTERNACIONAL', 'Bleeding Love', 'Leona Lewis', 0],

['POP INTERNACIONAL', 'All About That Bass', 'Meghan Trainor', 0],
['POP INTERNACIONAL', 'Rude', 'MAGIC!', 0],
['POP INTERNACIONAL', 'Somebody That I Used to Know', 'Gotye ft. Kimbra', 0],

['POP INTERNACIONAL', 'Shut Up and Dance', 'WALK THE MOON', 0],
['POP INTERNACIONAL', 'Take Me to Church', 'Hozier', 0],
['POP INTERNACIONAL', 'Pompeii', 'Bastille', 0],

['POP INTERNACIONAL', 'Despacito', 'Luis Fonsi ft. Daddy Yankee', 0],
['POP INTERNACIONAL', 'Ai Se Eu Te Pego', 'Michel Teló', 0],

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
// =====================================================
// BALADAS - MUY CONOCIDAS / FÁCILES
// =====================================================

['BALADAS', 'Colgando en tus manos', 'Carlos Baute y Marta Sánchez', 0],
['BALADAS', 'Te regalo', 'Carlos Baute', 0],

['BALADAS', 'Es por ti', 'Juanes', 0],
['BALADAS', 'Para tu amor', 'Juanes', 0],
['BALADAS', 'Nada valgo sin tu amor', 'Juanes', 0],

['BALADAS', 'Que me alcance la vida', 'Sin Bandera', 0],
['BALADAS', 'Mientes tan bien', 'Sin Bandera', 0],
['BALADAS', 'Suelta mi mano', 'Sin Bandera', 0],

['BALADAS', 'Coleccionista de canciones', 'Camila', 0],
['BALADAS', 'Bésame', 'Camila', 0],
['BALADAS', 'Solo para ti', 'Camila', 0],

['BALADAS', 'Me muero', 'La Quinta Estación', 0],
['BALADAS', 'El sol no regresa', 'La Quinta Estación', 0],
['BALADAS', 'Algo más', 'La Quinta Estación', 0],

['BALADAS', 'Rosas', 'La Oreja de Van Gogh', 0],
['BALADAS', 'La playa', 'La Oreja de Van Gogh', 0],
['BALADAS', 'Puedes contar conmigo', 'La Oreja de Van Gogh', 0],
['BALADAS', 'Jueves', 'La Oreja de Van Gogh', 0],

['BALADAS', 'Me dediqué a perderte', 'Alejandro Fernández', 0],
['BALADAS', 'Si tú supieras', 'Alejandro Fernández', 0],
['BALADAS', 'Como quien pierde una estrella', 'Alejandro Fernández', 0],

['BALADAS', 'La incondicional', 'Luis Miguel', 0],
['BALADAS', 'Ahora te puedes marchar', 'Luis Miguel', 0],
['BALADAS', 'Hasta que me olvides', 'Luis Miguel', 0],
['BALADAS', 'Entrégate', 'Luis Miguel', 0],

['BALADAS', 'Experiencia religiosa', 'Enrique Iglesias', 0],
['BALADAS', 'Héroe', 'Enrique Iglesias', 0],
['BALADAS', 'Nunca te olvidaré', 'Enrique Iglesias', 0],

['BALADAS', 'Aquí estoy yo', 'Luis Fonsi', 0],
['BALADAS', 'No me doy por vencido', 'Luis Fonsi', 0],
['BALADAS', 'Imagíname sin ti', 'Luis Fonsi', 0],

['BALADAS', 'Te vi venir', 'Sin Bandera', 0],
['BALADAS', 'Que vida la mía', 'Reik', 0],
['BALADAS', 'Noviembre sin ti', 'Reik', 0],
['BALADAS', 'Yo quisiera', 'Reik', 0],
['BALADAS', 'Creo en ti', 'Reik', 0],

['BALADAS', 'Todo lo que hago, lo hago por ti', 'Bryan Adams', 0],
['BALADAS', 'Heaven', 'Bryan Adams', 0],

['BALADAS', 'Angels', 'Robbie Williams', 0],
['BALADAS', 'She’s the One', 'Robbie Williams', 0],

['BALADAS', 'You’re Beautiful', 'James Blunt', 0],
['BALADAS', 'Bleeding Love', 'Leona Lewis', 0],

['BALADAS', 'Apologize', 'OneRepublic', 0],
['BALADAS', 'The Scientist', 'Coldplay', 0],
['BALADAS', 'Fix You', 'Coldplay', 0],

['BALADAS', 'Iris', 'Goo Goo Dolls', 0],
['BALADAS', 'More Than Words', 'Extreme', 0],
['BALADAS', 'Always', 'Bon Jovi', 0],
['BALADAS', 'Wind of Change', 'Scorpions', 0],
['BALADAS', 'Still Loving You', 'Scorpions', 0],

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
// =====================================================
// PELICULAS - TEMAS MUY FÁCILES / ICÓNICOS
// =====================================================

['PELICULAS', 'Gonna Fly Now (Rocky)', 'Bill Conti', 0],
['PELICULAS', 'Burning Heart (Rocky IV)', 'Survivor', 0],

['PELICULAS', 'The Power of Love (Volver al Futuro)', 'Huey Lewis and the News', 0],
['PELICULAS', 'Johnny B. Goode (Volver al Futuro)', 'Chuck Berry', 0],

['PELICULAS', 'You’re the Best (Karate Kid)', 'Joe Esposito', 0],

['PELICULAS', 'I Believe I Can Fly (Space Jam)', 'R. Kelly', 0],
['PELICULAS', 'Space Jam (Space Jam)', 'Quad City DJ’s', 0],

['PELICULAS', 'All Star (Shrek)', 'Smash Mouth', 0],
['PELICULAS', 'I’m a Believer (Shrek)', 'Smash Mouth', 0],
['PELICULAS', 'Hallelujah (Shrek)', 'Rufus Wainwright', 0],

['PELICULAS', 'You’ve Got a Friend in Me (Toy Story)', 'Randy Newman', 0],
['PELICULAS', 'When She Loved Me (Toy Story 2)', 'Sarah McLachlan', 0],

['PELICULAS', 'Life Is a Highway (Cars)', 'Rascal Flatts', 0],
['PELICULAS', 'Real Gone (Cars)', 'Sheryl Crow', 0],

['PELICULAS', 'I Like to Move It (Madagascar)', ' will.i.am', 0],

['PELICULAS', 'Kung Fu Fighting (Kung Fu Panda)', 'CeeLo Green & Jack Black', 0],

['PELICULAS', 'Maniac (Flashdance)', 'Michael Sembello', 0],

['PELICULAS', 'Pretty Woman (Mujer Bonita)', 'Roy Orbison', 0],
['PELICULAS', 'Oh, Pretty Woman (Mujer Bonita)', 'Roy Orbison', 0],

['PELICULAS', 'I Say a Little Prayer (La boda de mi mejor amigo)', 'Diana King', 0],

['PELICULAS', 'Old Time Rock and Roll (Negocios Riesgosos)', 'Bob Seger', 0],

['PELICULAS', 'Born to Be Wild (Easy Rider)', 'Steppenwolf', 0],

['PELICULAS', 'Oh Yeah (Un experto en diversión)', 'Yello', 0],

['PELICULAS', 'Unchained Melody (Ghost)', 'The Righteous Brothers', 0],

['PELICULAS', 'Men in Black (Hombres de Negro)', 'Will Smith', 0],

['PELICULAS', 'Wild Wild West (Wild Wild West)', 'Will Smith', 0],

['PELICULAS', 'I Don’t Want to Wait (Dawson’s Creek)', 'Paula Cole', 0],

['PELICULAS', 'Kiss Me (Ella es así)', 'Sixpence None the Richer', 0],

['PELICULAS', 'Iris (City of Angels)', 'Goo Goo Dolls', 0],

['PELICULAS', 'There You’ll Be (Pearl Harbor)', 'Faith Hill', 0],

['PELICULAS', 'Decode (Crepúsculo)', 'Paramore', 0],
['PELICULAS', 'A Thousand Years (Crepúsculo)', 'Christina Perri', 0],

['PELICULAS', 'Decode (Twilight)', 'Paramore', 0],

['PELICULAS', 'Heathens (Suicide Squad)', 'Twenty One Pilots', 0],

['PELICULAS', 'Sunflower (Spider-Man: Into the Spider-Verse)', 'Post Malone & Swae Lee', 0],

['PELICULAS', 'Immortals (Big Hero 6)', 'Fall Out Boy', 0],

['PELICULAS', 'Happy Together (Minions)', 'The Turtles', 0],

['PELICULAS', 'Stayin’ Alive (Madagascar)', 'Bee Gees', 0],

['PELICULAS', 'Hooked on a Feeling (Guardianes de la Galaxia)', 'Blue Swede', 0],

['PELICULAS', 'Come and Get Your Love (Guardianes de la Galaxia)', 'Redbone', 0],

['PELICULAS', 'I Will Survive (Priscilla)', 'Gloria Gaynor', 0],

['PELICULAS', 'Born Slippy (Trainspotting)', 'Underworld', 0],

['PELICULAS', 'Misirlou (Pulp Fiction)', 'Dick Dale', 0],

['PELICULAS', 'You Never Can Tell (Pulp Fiction)', 'Chuck Berry', 0],

['PELICULAS', 'Twist and Shout (Un experto en diversión)', 'The Beatles', 0],

['PELICULAS', 'Everybody Needs Somebody to Love (The Blues Brothers)', 'The Blues Brothers', 0],

['PELICULAS', 'Jailhouse Rock (Elvis)', 'Elvis Presley', 0],

['PELICULAS', 'Stay (Interstellar)', 'Hans Zimmer', 0],

['PELICULAS', 'Hedwig’s Theme (Harry Potter)', 'John Williams', 0],

['PELICULAS', 'The Imperial March (Star Wars)', 'John Williams', 0],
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
// =====================================================
// DISNEY - DIBUJITOS / VERSIONES EN ESPAÑOL
// MUY RECONOCIBLES
// =====================================================

// EL REY LEÓN
['DISNEY', 'El Ciclo Sin Fin (El Rey León)', 'El Rey León', 0],
['DISNEY', 'Yo Voy a Ser Rey León (El Rey León)', 'El Rey León', 0],
['DISNEY', 'Esta Noche es Para Amar (El Rey León)', 'El Rey León', 0],

// HÉRCULES
['DISNEY', 'De Cero a Héroe (Hércules)', 'Hércules', 0],
['DISNEY', 'No Diré que es Amor (Hércules)', 'Hércules', 0],
['DISNEY', 'No Importa la Distancia (Hércules)', 'Hércules', 0],

// MULÁN
['DISNEY', 'Mi Reflejo (Mulán)', 'Mulán', 0],
['DISNEY', 'Mi Dulce y Linda Flor (Mulán)', 'Mulán', 0],

// TARZÁN
['DISNEY', 'En Mi Corazón Vivirás (Tarzán)', 'Phil Collins', 0],
['DISNEY', 'Hijo de Hombre (Tarzán)', 'Phil Collins', 0],
['DISNEY', 'Dos Mundos (Tarzán)', 'Phil Collins', 0],

// EL LIBRO DE LA SELVA
['DISNEY', 'Busca lo Más Vital (El Libro de la Selva)', 'El Libro de la Selva', 0],
['DISNEY', 'Quiero Ser Como Tú (El Libro de la Selva)', 'El Libro de la Selva', 0],

// LA BELLA Y LA BESTIA
['DISNEY', 'Qué Festín (La Bella y la Bestia)', 'La Bella y la Bestia', 0],
['DISNEY', 'Bonjour (La Bella y la Bestia)', 'La Bella y la Bestia', 0],

// LA SIRENITA
['DISNEY', 'Pobres Almas en Desgracia (La Sirenita)', 'La Sirenita', 0],
['DISNEY', 'En el Fondo del Mar (La Sirenita)', 'La Sirenita', 0],

// ALADDÍN
['DISNEY', 'Arabian Nights (Aladdín)', 'Aladdín', 0],
['DISNEY', 'Un Salto Adelante (Aladdín)', 'Aladdín', 0],

// POCAHONTAS
['DISNEY', 'Qué Será Quiero Saber (Pocahontas)', 'Pocahontas', 0],

// EL JOROBADO DE NOTRE DAME
['DISNEY', 'Fuego de Infierno (El Jorobado de Notre Dame)', 'El Jorobado de Notre Dame', 0],
['DISNEY', 'Fuera (El Jorobado de Notre Dame)', 'El Jorobado de Notre Dame', 0],

// TOY STORY
['DISNEY', 'Cuando Ella Me Amaba (Toy Story 2)', 'Toy Story 2', 0],
['DISNEY', 'Yo Soy Tu Amigo Fiel - Wheezy (Toy Story 2)', 'Toy Story 2', 0],

// MONSTERS INC.
['DISNEY', 'Si No Te Tengo a Ti (Monsters Inc.)', 'Monsters Inc.', 0],

// CARS
['DISNEY', 'Nuestro Pueblo (Cars)', 'Cars', 0],
['DISNEY', 'Ruta 66 (Cars)', 'Cars', 0],

// RATATOUILLE
['DISNEY', 'Le Festin (Ratatouille)', 'Camille', 0],

// ENREDADOS
['DISNEY', 'Veo en Ti la Luz (Enredados)', 'Enredados', 0],
['DISNEY', 'Cuando Mi Vida Va a Comenzar (Enredados)', 'Enredados', 0],

// FROZEN
['DISNEY', 'Hazme un Muñeco de Nieve (Frozen)', 'Frozen', 0],
['DISNEY', 'El Amor es una Puerta Abierta (Frozen)', 'Frozen', 0],
['DISNEY', 'En Verano (Frozen)', 'Frozen', 0],

// MOANA
['DISNEY', 'Cuán Lejos Voy (Moana)', 'Moana', 0],
['DISNEY', 'De Nada (Moana)', 'Moana', 0],
['DISNEY', 'Brillante (Moana)', 'Moana', 0],

// ENCANTO
['DISNEY', 'La Familia Madrigal (Encanto)', 'Encanto', 0],
['DISNEY', 'En lo Profundo (Encanto)', 'Encanto', 0],

// COCO
['DISNEY', 'El Latido de Mi Corazón (Coco)', 'Coco', 0],
['DISNEY', 'La Llorona (Coco)', 'Coco', 0],

// LILO & STITCH
['DISNEY', 'Hawaiian Roller Coaster Ride (Lilo & Stitch)', 'Lilo & Stitch', 0],

// LOS ARISTOGATOS
['DISNEY', 'Todos Quieren Ser Ya Gato Jazz (Los Aristogatos)', 'Los Aristogatos', 0],

// ROBIN HOOD
['DISNEY', 'Oo-De-Lally (Robin Hood)', 'Robin Hood', 0],

// PETER PAN
['DISNEY', 'Puedes Volar (Peter Pan)', 'Peter Pan', 0],

// BLANCANIEVES
['DISNEY', 'Heigh-Ho (Blancanieves)', 'Blancanieves', 0],

// CENICIENTA
['DISNEY', 'Bibbidi-Bobbidi-Boo (Cenicienta)', 'Cenicienta', 0],

// LA PRINCESA Y EL SAPO
['DISNEY', 'Ya Llegaré (La Princesa y el Sapo)', 'La Princesa y el Sapo', 0],

// ZOOTOPIA
['DISNEY', 'Inténtalo (Zootopia)', 'Shakira', 0],

// RED
['DISNEY', 'Nadie Como Tú (Red)', '4*TOWN', 0],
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
// =====================================================
// MUSICA LATINA - MUY FÁCILES / IMPRESCINDIBLES
// =====================================================

// SHAKIRA
['MUSICA LATINA', 'Ciega, sordomuda', 'Shakira', 0],
['MUSICA LATINA', 'Ojos así', 'Shakira', 0],
['MUSICA LATINA', 'Suerte', 'Shakira', 0],
['MUSICA LATINA', 'Inevitable', 'Shakira', 0],
['MUSICA LATINA', 'Waka Waka', 'Shakira', 0],

// THALÍA
['MUSICA LATINA', 'Amor a la mexicana', 'Thalía', 0],
['MUSICA LATINA', 'Arrasando', 'Thalía', 0],
['MUSICA LATINA', 'Piel morena', 'Thalía', 0],

// PAULINA RUBIO
['MUSICA LATINA', 'Y yo sigo aquí', 'Paulina Rubio', 0],
['MUSICA LATINA', 'Ni una sola palabra', 'Paulina Rubio', 0],

// CHAYANNE
['MUSICA LATINA', 'Torero', 'Chayanne', 0],
['MUSICA LATINA', 'Salomé', 'Chayanne', 0],
['MUSICA LATINA', 'Provócame', 'Chayanne', 0],
['MUSICA LATINA', 'Dejaría todo', 'Chayanne', 0],

// LUIS MIGUEL
['MUSICA LATINA', 'Ahora te puedes marchar', 'Luis Miguel', 0],
['MUSICA LATINA', 'Suave', 'Luis Miguel', 0],
['MUSICA LATINA', 'Será que no me amas', 'Luis Miguel', 0],

// GLORIA ESTEFAN
['MUSICA LATINA', 'Conga', 'Gloria Estefan & Miami Sound Machine', 0],
['MUSICA LATINA', 'Mi tierra', 'Gloria Estefan', 0],
['MUSICA LATINA', 'Oye mi canto', 'Gloria Estefan', 0],

// CARLOS VIVES
['MUSICA LATINA', 'La bicicleta', 'Carlos Vives & Shakira', 0],
['MUSICA LATINA', 'Robarte un beso', 'Carlos Vives & Sebastián Yatra', 0],

// JUAN LUIS GUERRA
['MUSICA LATINA', 'El Niagara en bicicleta', 'Juan Luis Guerra', 0],
['MUSICA LATINA', 'Visa para un sueño', 'Juan Luis Guerra', 0],

// SANTANA
['MUSICA LATINA', 'Corazón espinado', 'Santana ft. Maná', 0],
['MUSICA LATINA', 'Maria Maria', 'Santana', 0],

// BACILOS
['MUSICA LATINA', 'Mi primer millón', 'Bacilos', 0],
['MUSICA LATINA', 'Pasos de gigante', 'Bacilos', 0],

// JARABE DE PALO
['MUSICA LATINA', 'La flaca', 'Jarabe de Palo', 0],
['MUSICA LATINA', 'Depende', 'Jarabe de Palo', 0],

// JULIETA VENEGAS
['MUSICA LATINA', 'Me voy', 'Julieta Venegas', 0],
['MUSICA LATINA', 'Limón y sal', 'Julieta Venegas', 0],
['MUSICA LATINA', 'Andar conmigo', 'Julieta Venegas', 0],

// MIRANDA!
['MUSICA LATINA', 'Don', 'Miranda!', 0],
['MUSICA LATINA', 'Perfecta', 'Miranda! ft. Julieta Venegas', 0],
['MUSICA LATINA', 'Yo te diré', 'Miranda!', 0],

// SIN BANDERA
['MUSICA LATINA', 'Entra en mi vida', 'Sin Bandera', 0],
['MUSICA LATINA', 'Kilómetros', 'Sin Bandera', 0],

// REIK
['MUSICA LATINA', 'Noviembre sin ti', 'Reik', 0],
['MUSICA LATINA', 'Yo quisiera', 'Reik', 0],

// LA QUINTA ESTACIÓN
['MUSICA LATINA', 'El sol no regresa', 'La Quinta Estación', 0],
['MUSICA LATINA', 'Me muero', 'La Quinta Estación', 0],

// ALEJANDRO SANZ
['MUSICA LATINA', 'Corazón partío', 'Alejandro Sanz', 0],
['MUSICA LATINA', 'Amiga mía', 'Alejandro Sanz', 0],

// DIEGO TORRES
['MUSICA LATINA', 'Color esperanza', 'Diego Torres', 0],
['MUSICA LATINA', 'Tratar de estar mejor', 'Diego Torres', 0],

// DAVID BISBAL
['MUSICA LATINA', 'Ave María', 'David Bisbal', 0],
['MUSICA LATINA', 'Bulería', 'David Bisbal', 0],

// NEK
['MUSICA LATINA', 'Laura no está', 'Nek', 0],

// EROS RAMAZZOTTI
['MUSICA LATINA', 'La cosa más bella', 'Eros Ramazzotti', 0],

// DONATO Y ESTÉFANO
['MUSICA LATINA', 'Sin ti', 'Donato y Estéfano', 0],

// KING AFRICA
['MUSICA LATINA', 'La bomba', 'King África', 0],
['MUSICA LATINA', 'Salta', 'King África', 0],

// PROYECTO UNO
['MUSICA LATINA', 'El tiburón', 'Proyecto Uno', 0],

// AZÚCAR MORENO
['MUSICA LATINA', 'Solo se vive una vez', 'Azúcar Moreno', 0],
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
// =====================================================
// HITS ACTUALES - MUY CONOCIDAS / FÁCILES
// =====================================================

// LATINOS / RIOPLATENSES
['HITS ACTUALES', 'SUPERESTRELLA', 'Aitana', 0],
['HITS ACTUALES', 'AL GOLPITO', 'Quevedo & Nueva Línea', 0],
['HITS ACTUALES', 'Dai Dai', 'Shakira & Burna Boy', 0],
['HITS ACTUALES', 'La Plena (W Sound 05)', 'W Sound, Beéle & Ovy On The Drums', 0],
['HITS ACTUALES', 'capaz (merengueton)', 'Alleh & Yorghaki', 0],

['HITS ACTUALES', 'Columbia', 'Quevedo', 0],
['HITS ACTUALES', 'Quédate', 'Quevedo & Bizarrap', 0],
['HITS ACTUALES', 'Buenas', 'Quevedo & Saiko', 0],

['HITS ACTUALES', 'La Falda', 'Myke Towers', 0],
['HITS ACTUALES', 'LALA', 'Myke Towers', 0],

['HITS ACTUALES', 'La Bachata', 'Manuel Turizo', 0],
['HITS ACTUALES', 'Vagabundo', 'Sebastián Yatra, Manuel Turizo & Beéle', 0],

['HITS ACTUALES', 'Qlona', 'Karol G & Peso Pluma', 0],
['HITS ACTUALES', 'Amargura', 'Karol G', 0],
['HITS ACTUALES', 'TQG', 'Karol G & Shakira', 0],

['HITS ACTUALES', 'BAILE INoLVIDABLE', 'Bad Bunny', 0],
['HITS ACTUALES', 'DtMF', 'Bad Bunny', 0],
['HITS ACTUALES', 'NUEVAYoL', 'Bad Bunny', 0],

['HITS ACTUALES', 'Todo de Ti', 'Rauw Alejandro', 0],
['HITS ACTUALES', 'Desesperados', 'Rauw Alejandro & Chencho Corleone', 0],

['HITS ACTUALES', 'La Triple T', 'TINI', 0],
['HITS ACTUALES', 'Cupido', 'TINI', 0],

['HITS ACTUALES', 'Miénteme', 'TINI & María Becerra', 0],
['HITS ACTUALES', 'Corazón Vacío', 'María Becerra', 0],
['HITS ACTUALES', 'Ojalá', 'María Becerra', 0],

['HITS ACTUALES', 'Los del Espacio', 'LIT killah, Tiago PZK, María Becerra, Duki, Emilia, Rusherking, Big One & FMK', 0],
['HITS ACTUALES', 'Un Finde', 'Big One, FMK & Ke Personajes', 0],

['HITS ACTUALES', 'En la Intimidad', 'Big One, Emilia & Callejero Fino', 0],
['HITS ACTUALES', 'Blackout', 'Emilia, TINI & Nicki Nicole', 0],

['HITS ACTUALES', 'Mamichula', 'Trueno & Nicki Nicole', 0],
['HITS ACTUALES', 'Dance Crip', 'Trueno', 0],

['HITS ACTUALES', 'Además de Mí Remix', 'Rusherking, KHEA, Duki, María Becerra, Lit Killah & Tiago PZK', 0],

['HITS ACTUALES', 'La Morocha', 'Luck Ra & BM', 0],
['HITS ACTUALES', 'Te Mentiría', 'Luck Ra', 0],

// INTERNACIONALES MUY FÁCILES
['HITS ACTUALES', 'Blinding Lights', 'The Weeknd', 0],
['HITS ACTUALES', 'Save Your Tears', 'The Weeknd', 0],

['HITS ACTUALES', 'As It Was', 'Harry Styles', 0],
['HITS ACTUALES', 'Watermelon Sugar', 'Harry Styles', 0],

['HITS ACTUALES', 'Levitating', 'Dua Lipa', 0],
['HITS ACTUALES', 'Don’t Start Now', 'Dua Lipa', 0],

['HITS ACTUALES', 'Flowers', 'Miley Cyrus', 0],

['HITS ACTUALES', 'Bad Habits', 'Ed Sheeran', 0],

['HITS ACTUALES', 'Dance The Night', 'Dua Lipa', 0],

['HITS ACTUALES', 'Espresso', 'Sabrina Carpenter', 0],

['HITS ACTUALES', 'Too Sweet', 'Hozier', 0],

['HITS ACTUALES', 'Ordinary', 'Alex Warren', 0],

].map(x => ({
    category: x[0],
    title: x[1],
    artist: x[2],
    start: x[3],
    spotify: ''
}));
let songs;
try {
    songs=JSON.parse(localStorage.getItem('hitmaniaLibrary')) || defaults
} catch {
    songs=defaults
}
songs=songs.map((s, index) => ({
    ...s,
    id:s.id || `song-${Date.now()}-${index}`,
    spotify:s.spotify || ''
}));
try {
   
} catch(e) {
    console.log('localStorage no disponible, continúa HITMANÍA');
}
// Guardamos los identificadores para que la Cola del Show siga apuntando a la misma canción.

let editing=-1;
function showPanel(p) {
    classicPanel.classList.toggle('active', p === 'classic');
    karaokePanel.classList.toggle('active', p === 'karaoke');
    configPanel.classList.toggle('active', p === 'config');
    classicTab.classList.toggle('active', p === 'classic');
    karaokeTab.classList.toggle('active', p === 'karaoke');
    configTab.classList.toggle('active', p === 'config');
    if(p === 'karaoke')location.hash='karaoke';
    else if(p === 'config')location.hash='config';
    else history.replaceState(null, '', location.pathname+location.search);
}
function persist() {
    localStorage.setItem('hitmaniaLibrary', JSON.stringify(songs));
    renderClassic()
}
function searchSpotify() {
    let q=(title.value+' '+artist.value).trim();
    if(!q) {
        alert('Escribí el nombre o el artista.');
        return
    }
    fetch('/abrir-spotify?q='+encodeURIComponent(q)).catch(() => window.open('https://open.spotify.com/search/'+encodeURIComponent(q)))
}
function saveSong() {
    let s= {
        id:editing >= 0 ? songs[editing].id : ((crypto.randomUUID && crypto.randomUUID()) || `song-${Date.now()}`),
        title:title.value.trim(),
        artist:artist.value.trim(),
        category:category.value.trim().toUpperCase(),
        start:Number(start.value) || 0,
        spotify:spotifyUrl.value.trim()
    }
    ;
    if(!s.title || !s.artist || !s.category) {
        alert('Completá canción, artista y categoría.');
        return
    }
    if(editing >= 0)songs[editing]=s;
    else songs.push(s);
    clearForm();
    persist()
}
function edit(i) {
    let s=songs[i];
    editing=i;
    title.value=s.title;
    artist.value=s.artist;
    category.value=s.category;
    start.value=s.start;
    spotifyUrl.value=s.spotify || '';
    saveBtn.textContent='💾 GUARDAR CAMBIOS';
    cancelBtn.style.display='inline-block';
    scrollTo( {
        top:0, behavior:'smooth'
    }
    )
}
function cancelEdit() {
    clearForm()
}
function clearForm() {
    editing=-1;
    title.value='';
    artist.value='';
    category.value='';
    start.value=30;
    spotifyUrl.value='';
    saveBtn.textContent='＋ GUARDAR CANCIÓN';
    cancelBtn.style.display='none'
}
function del(i) {
    if(confirm('¿Eliminar esta canción?')) {
        songs.splice(i, 1);
        persist()
    }
}
function openSong(i) {
    let s=songs[i], url=(s.spotify || '').trim(), ep=url?'/abrir-spotify?url='+encodeURIComponent(url):'/abrir-spotify?q='+encodeURIComponent(s.title+' '+s.artist);
    fetch(ep).catch(() => window.open(url || ('https://open.spotify.com/search/'+encodeURIComponent(s.title+' '+s.artist))))
}
function renderClassic() {
    let q=search.value.toLowerCase(), filtered=songs.map((s, i) => ( {
        ...s, i
    }
    )).filter(s => (s.title+' '+s.artist+' '+s.category).toLowerCase().includes(q));
    rows.innerHTML=filtered.map(s => `<div class="songrow"><div><b>${esc(s.title)}</b><div class="meta">${esc(s.artist)} · ${esc(s.category)} · desde ${s.start}s ${s.spotify?'· enlace guardado':'· abre búsqueda'}</div></div><div><button class="small queueAdd" onclick="addSongToShow(${s.i})">➕ Agregar</button> <button class="small open" onclick="openSong(${s.i})">Spotify</button> <button class="small edit" onclick="edit(${s.i})">Editar</button> <button class="small del" onclick="del(${s.i})">Borrar</button></div></div>`).join('') || '<p class="help">No se encontraron canciones.</p>';
    let cs=[...new Set(songs.map(s => s.category))];
    cats.innerHTML=cs.map(c => `<option value="${esc(c)}">`).join('');
    stats.textContent=`${songs.length} canciones · ${cs.length} categorías · guardado automático`
}

function onYouTubeIframeAPIReady() {
    preview=new YT.Player('previewPlayer', {
        height:'100%', width:'100%', playerVars: {
    playsinline: 1,
    rel: 0,
    modestbranding: 1,
    origin: window.location.origin
}
        , events: {
            onReady:() => {
                previewReady=true
            }
            , onError:e => {
    kStatus.textContent='ERROR YOUTUBE: ' + e.data;
    console.log('ERROR YOUTUBE:', e.data);
}
        }
    }
    )
}
function videoId(v) {
    v=(v || '').trim();
    if(/^[A-Za-z0-9_-]{11}$/.test(v))return v;
    try {
        let u=new URL(v);
        if(u.hostname.includes('youtu.be'))return u.pathname.split('/').filter(Boolean)[0] || '';
        if(u.searchParams.get('v'))return u.searchParams.get('v');
        let m=u.pathname.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
        return m?m[1]:''
    } catch {
        return ''
    }
}
async function loadKLibrary() {
    try {
        let r=await fetch('/karaoke-library?t='+Date.now(), {
            cache:'no-store'
        }
        );
        kLibrary=await r.json();
        if(!Array.isArray(kLibrary))kLibrary=[]
    } catch {
        kLibrary=[];
        kStatus.textContent='No se pudo leer la biblioteca.'
    }
    renderKaraoke()
}
async function saveKLibrary() {
    let r=await fetch('/karaoke-library', {
        method:'POST', headers: {
            'Content-Type':'application/json'
        }
        , body:JSON.stringify(kLibrary)
    }
    );
    if(!r.ok)throw new Error('save')
}
function loadPreview() {
    let id=videoId(kUrl.value);
    if(!id) {
        kStatus.textContent='El enlace de YouTube no parece válido.';
        return
    }
    if(previewReady) {
        preview.loadVideoById(id, Math.max(0, +kStartAt.value || 0));
        kStatus.textContent='Video cargado. Reproducilo y marcá el desafío en el momento exacto.'
    }
}
function markChallenge() {
    if(!previewReady) {
        kStatus.textContent='Primero cargá el video.';
        return
    }
    kChallengeAt.value=(preview.getCurrentTime() || 0).toFixed(1);
    kStatus.textContent='Desafío marcado en '+fmt(+kChallengeAt.value)
}
async function saveKaraoke() {
    let id=videoId(kUrl.value), item= {
        id:kEditing || ((crypto.randomUUID && crypto.randomUUID()) || String(Date.now())), title:kTitle.value.trim(), artist:kArtist.value.trim(), category:kCategory.value.trim().toUpperCase(), url:kUrl.value.trim(), videoId:id, startAt:+kStartAt.value || 0, challengeAt:+kChallengeAt.value || 0
    }
    ;
    if(!item.title || !item.artist || !item.category || !id) {
        alert('Completá título, artista, categoría y un enlace válido.');
        return
    }
    let i=kLibrary.findIndex(x => x.id === item.id);
    if(i >= 0)kLibrary[i]=item;
    else kLibrary.unshift(item);
    try {
        await saveKLibrary();
        cancelKEdit();
        renderKaraoke();
        kStatus.textContent='Karaoke guardado permanentemente.'
    } catch {
        kStatus.textContent='No se pudo guardar. Verificá que HITMANÍA esté iniciado con el archivo BAT.'
    }
}
function editK(id) {
    let x=kLibrary.find(v => v.id === id);
    if(!x)return;
    kEditing=id;
    kTitle.value=x.title || '';
    kArtist.value=x.artist || '';
    kCategory.value=x.category || '';
    kUrl.value=x.url || ('https://www.youtube.com/watch?v='+x.videoId);
    kStartAt.value=x.startAt || 0;
    kChallengeAt.value=x.challengeAt || 0;
    kSaveBtn.textContent='💾 GUARDAR CAMBIOS';
    kCancelBtn.style.display='inline-block';
    showPanel('karaoke');
    loadPreview();
    scrollTo( {
        top:0, behavior:'smooth'
    }
    )
}
function cancelKEdit() {
    kEditing=null;
    kTitle.value='';
    kArtist.value='';
    kCategory.value='';
    kUrl.value='';
    kStartAt.value=0;
    kChallengeAt.value=30;
    kSaveBtn.textContent='＋ GUARDAR KARAOKE';
    kCancelBtn.style.display='none'
}
async function delK(id) {
    if(!confirm('¿Eliminar este karaoke?'))return;
    kLibrary=kLibrary.filter(x => x.id !== id);
    try {
        await saveKLibrary();
        renderKaraoke()
    } catch {
        kStatus.textContent='No se pudo eliminar.'
    }
}
function testK(id) {
    let x=kLibrary.find(v => v.id === id);
    if(!x)return;
    editK(id)
}
function renderKaraoke() {
    let q=(kSearch.value || '').toLowerCase(), list=kLibrary.filter(x => (x.title+' '+x.artist+' '+x.category).toLowerCase().includes(q));
    kRows.innerHTML=list.map(x => `<div class="songrow"><div><b>${esc(x.title)} <span class="badge">desafío ${fmt(x.challengeAt)}</span></b><div class="meta">${esc(x.artist)} · ${esc(x.category)} · comienza en ${fmt(x.startAt||0)}</div></div><div><button class="small queueAdd" onclick="addKaraokeToQueue('${x.id}')">➕ Agregar</button> <button class="small open" onclick="testK('${x.id}')">Probar</button> <button class="small edit" onclick="editK('${x.id}')">Editar</button> <button class="small del" onclick="delK('${x.id}')">Borrar</button></div></div>`).join('') || '<p class="help">Todavía no hay karaokes guardados.</p>';
    let cs=[...new Set(kLibrary.map(x => x.category))];
    kStats.textContent=`${kLibrary.length} karaokes · ${cs.length} categorías · guardados en karaoke-library.json`
}
function fmt(s) {
    s=Math.max(0, +s || 0);
    return String(Math.floor(s/60)).padStart(2, '0')+':'+String(Math.floor(s%60)).padStart(2, '0')
}
function esc(x) {
    return String(x ?? '').replace(/[&<>"']/g, m => ( {
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }
    [m]))
}
const DEFAULT_CONFIG= {
    version:'10.5.0', roundTime:30, correctPoints:1, errorPoints:-1, team1:'Equipo 1', team2:'Equipo 2', showTimer:true, sounds:true, animations:true
}
;
let currentConfig= {
    ...DEFAULT_CONFIG
}
;
async function loadConfig() {
    try {
        const r=await fetch('/configuracion?t='+Date.now(), {
            cache:'no-store'
        }
        );
        if(!r.ok)throw new Error('load');
        currentConfig= {
            ...DEFAULT_CONFIG, ...await r.json()
        }
        ;
    } catch {
        currentConfig= {
            ...DEFAULT_CONFIG
        }
        ;
        configStatus.textContent='No se pudo leer la configuración. Reiniciá HITMANÍA con el archivo BAT.';
    }
    cfgRoundTime.value=currentConfig.roundTime;
    cfgCorrectPoints.value=currentConfig.correctPoints;
    cfgErrorPoints.value=currentConfig.errorPoints;
    cfgTeam1.value=currentConfig.team1;
    cfgTeam2.value=currentConfig.team2;
    cfgShowTimer.checked=!!currentConfig.showTimer;
    cfgSounds.checked=!!currentConfig.sounds;
    cfgAnimations.checked=!!currentConfig.animations;
}
async function saveConfig() {
    const c= {
        version:'10.5.0', roundTime:Math.max(5, Math.min(600, Number(cfgRoundTime.value) || 30)), correctPoints:Number(cfgCorrectPoints.value) || 0, errorPoints:Number(cfgErrorPoints.value) || 0, team1:cfgTeam1.value.trim() || 'Equipo 1', team2:cfgTeam2.value.trim() || 'Equipo 2', showTimer:cfgShowTimer.checked, sounds:cfgSounds.checked, animations:cfgAnimations.checked
    }
    ;
    try {
        const r=await fetch('/configuracion', {
            method:'POST', headers: {
                'Content-Type':'application/json'
            }
            , body:JSON.stringify(c)
        }
        );
        if(!r.ok)throw new Error('save');
        currentConfig=c;
        configStatus.textContent='Configuración guardada. Conductor y TV la usarán al volver a abrirlos.';
    } catch {
        configStatus.textContent='No se pudo guardar. Verificá que HITMANÍA esté iniciado con el archivo BAT.';
    }
}
async function resetConfig() {
    if(!confirm('¿Restablecer la configuración original?'))return;
    currentConfig= {
        ...DEFAULT_CONFIG
    }
    ;
    cfgRoundTime.value=currentConfig.roundTime;
    cfgCorrectPoints.value=currentConfig.correctPoints;
    cfgErrorPoints.value=currentConfig.errorPoints;
    cfgTeam1.value=currentConfig.team1;
    cfgTeam2.value=currentConfig.team2;
    cfgShowTimer.checked=currentConfig.showTimer;
    cfgSounds.checked=currentConfig.sounds;
    cfgAnimations.checked=currentConfig.animations;
    await saveConfig();
    configStatus.textContent='Configuración restablecida y guardada.';
}
renderClassic();
loadKLibrary();
loadConfig();
if(location.hash === '#karaoke')showPanel('karaoke');
else if(location.hash === '#config')showPanel('config');
