// Section headings named after PokéAPI resources and fields. Same columns as strings.js.
export const HEADINGS = `
pokemon|ポケモン|ポケモン|포켓몬|宝可梦|寶可夢|Pokémon|Pokémon|Pokémon|Pokémon|Pokémon|Pokémon
pokemon species|ポケモンの種類|ポケモンの しゅるい|포켓몬 종|宝可梦种类|寶可夢種類|espèces de Pokémon|Pokémon-Arten|especies Pokémon|specie Pokémon|espécies de Pokémon|druhy Pokémonů
pokemon form|すがた|すがた|포켓몬 모습|宝可梦形态|寶可夢形態|formes de Pokémon|Pokémon-Formen|formas Pokémon|forme Pokémon|formas de Pokémon|formy Pokémonů
pokemon color|ポケモンの色|ポケモンの いろ|포켓몬 색|宝可梦颜色|寶可夢顏色|couleurs|Farben|colores|colori|cores|barvy
pokemon shape|ポケモンの形|ポケモンの かたち|포켓몬 형태|宝可梦体形|寶可夢體型|morphologies|Körperformen|formas corporales|forme del corpo|formatos|tvary
pokemon habitat|生息地|せいそくち|서식지|栖息地|棲息地|habitats|Lebensräume|hábitats|habitat|habitats|prostředí
egg group|タマゴグループ|タマゴ グループ|알 그룹|蛋群|蛋群|groupes d'Œuf|Ei-Gruppen|grupos huevo|gruppi uova|grupos de ovos|vaječné skupiny
gender|性別|せいべつ|성별|性别|性別|sexes|Geschlechter|sexos|sessi|sexos|pohlaví
growth rate|成長タイプ|せいちょう タイプ|성장 타입|经验类型|經驗類型|courbes d'expérience|Wachstumsraten|ritmos de crecimiento|crescita|taxas de crescimento|rychlosti růstu
nature|性格|せいかく|성격|性格|性格|natures|Wesen|naturalezas|nature|naturezas|povahy
stat|能力|のうりょく|능력치|能力|能力|statistiques|Statuswerte|estadísticas|statistiche|atributos|statistiky
characteristic|個性|こせい|개성|个性|個性|caractéristiques|Merkmale|características|caratteristiche|características|charakteristiky
ability|特性|とくせい|특성|特性|特性|talents|Fähigkeiten|habilidades|abilità|habilidades|schopnosti
type|タイプ|タイプ|타입|属性|屬性|types|Typen|tipos|tipi|tipos|typy
evolution chain|進化系統|しんか けいとう|진화 계통|进化链|進化鏈|chaînes d'évolution|Entwicklungsreihen|cadenas evolutivas|catene evolutive|cadeias evolutivas|vývojové řady
evolution trigger|進化のきっかけ|しんかの きっかけ|진화 계기|进化契机|進化契機|déclencheurs d'évolution|Entwicklungsauslöser|desencadenantes evolutivos|cause dell'evoluzione|gatilhos de evolução|spouštěče vývoje
evolution variable|進化の変数|しんかの へんすう|진화 변수|进化变量|進化變數|variables d'évolution|Entwicklungsvariablen|variables de evolución|variabili evolutive|variáveis de evolução|proměnné vývoje
move|わざ|わざ|기술|招式|招式|capacités|Attacken|movimientos|mosse|golpes|útoky
move ailment|状態異常|じょうたい いじょう|상태 이상|异常状态|異常狀態|altérations d'état|Statusprobleme|problemas de estado|alterazioni di stato|condições de status|stavové efekty
move battle style|バトルスタイル|バトル スタイル|배틀 스타일|对战风格|對戰風格|styles de combat|Kampfstile|estilos de combate|stili di lotta|estilos de batalha|bojové styly
move category|わざの分類|わざの ぶんるい|기술 분류|招式分类|招式分類|catégories de capacités|Attacken-Kategorien|categorías de movimientos|categorie di mosse|categorias de golpes|kategorie útoků
move damage class|ダメージの種類|ダメージの しゅるい|데미지 분류|伤害类别|傷害類別|classes de dégâts|Schadensklassen|clases de daño|classi di danno|classes de dano|druhy poškození
move learn method|覚え方|おぼえかた|배우는 방법|学习方式|學習方式|méthodes d'apprentissage|Lernmethoden|métodos de aprendizaje|metodi di apprendimento|métodos de aprendizado|způsoby učení
move target|わざの対象|わざの たいしょう|기술 대상|招式目标|招式目標|cibles|Ziele|objetivos|bersagli|alvos|cíle
machine|わざマシン|わざ マシン|기술머신|招式学习器|招式學習器|machines|Maschinen|máquinas|macchine|máquinas|stroje
item|道具|どうぐ|도구|道具|道具|objets|Items|objetos|strumenti|itens|předměty
item attribute|道具の性質|どうぐの せいしつ|도구 속성|道具特性|道具特性|attributs d'objets|Item-Eigenschaften|atributos de objetos|attributi degli strumenti|atributos de itens|vlastnosti předmětů
item category|道具の分類|どうぐの ぶんるい|도구 분류|道具分类|道具分類|catégories d'objets|Item-Kategorien|categorías de objetos|categorie di strumenti|categorias de itens|kategorie předmětů
item fling effect|なげつける効果|なげつける こうか|내던지기 효과|投掷效果|投擲效果|effets de Dégommage|Schleuder-Effekte|efectos de Lanzamiento|effetti di Lancio|efeitos de Arremesso|účinky hodu
item pocket|ポケット|ポケット|주머니|口袋|口袋|poches|Taschen|bolsillos|tasche|bolsos|kapsy
berry|きのみ|きのみ|나무열매|树果|樹果|baies|Beeren|bayas|bacche|frutas|bobule
berry firmness|きのみの固さ|きのみの かたさ|열매 단단함|树果硬度|樹果硬度|fermeté des baies|Beeren-Härte|dureza de bayas|durezza delle bacche|firmeza das frutas|tvrdost bobulí
berry flavor|きのみの味|きのみの あじ|열매 맛|树果味道|樹果味道|saveurs|Geschmäcker|sabores|sapori|sabores|chutě
currency|通貨|つうか|화폐|货币|貨幣|monnaies|Währungen|monedas|valute|moedas|měny
region|地方|ちほう|지방|地区|地區|régions|Regionen|regiones|regioni|regiões|regiony
location|場所|ばしょ|장소|地点|地點|lieux|Orte|lugares|luoghi|locais|místa
location area|エリア|エリア|구역|区域|區域|zones|Gebiete|zonas|aree|áreas|oblasti
pal park area|パルパークのエリア|パルパークの エリア|팔파크 구역|伙伴公园区域|夥伴公園區域|zones du Parc des Amis|Kumpelpark-Gebiete|zonas del Parque Compi|aree del Parco Amici|áreas do Pal Park|oblasti Pal Parku
generation|世代|せだい|세대|世代|世代|générations|Generationen|generaciones|generazioni|gerações|generace
pokedex|ポケモン図鑑|ポケモン ずかん|도감|图鉴|圖鑑|Pokédex|Pokédex|Pokédex|Pokédex|Pokédex|Pokédexy
version|バージョン|バージョン|버전|版本|版本|versions|Editionen|versiones|versioni|versões|verze
version group|バージョングループ|バージョン グループ|버전 그룹|版本组|版本組|groupes de versions|Editionsgruppen|grupos de versiones|gruppi di versioni|grupos de versões|skupiny verzí
encounter method|出会い方|であいかた|만남 방법|遭遇方式|遭遇方式|méthodes de rencontre|Begegnungsarten|métodos de encuentro|metodi di incontro|métodos de encontro|způsoby setkání
encounter condition|出現条件|しゅつげん じょうけん|출현 조건|遭遇条件|遭遇條件|conditions de rencontre|Begegnungsbedingungen|condiciones de encuentro|condizioni di incontro|condições de encontro|podmínky setkání
encounter condition value|条件の値|じょうけんの あたい|조건 값|条件取值|條件取值|valeurs de condition|Bedingungswerte|valores de condición|valori delle condizioni|valores de condição|hodnoty podmínek
contest type|コンテスト部門|コンテスト ぶもん|콘테스트 부문|大赛类别|大賽類別|catégories de concours|Wettbewerbsarten|tipos de concurso|categorie di gara|tipos de concurso|typy soutěží
contest effect|コンテスト効果|コンテスト こうか|콘테스트 효과|大赛效果|大賽效果|effets de concours|Wettbewerbseffekte|efectos de concurso|effetti di gara|efeitos de concurso|soutěžní účinky
super contest effect|スーパーコンテスト効果|スーパー コンテスト こうか|슈퍼 콘테스트 효과|超级大赛效果|超級大賽效果|effets de super concours|Super-Wettbewerbseffekte|efectos de Supercontest|effetti di Supergara|efeitos de superconcurso|účinky supersoutěží
pokeathlon stat|ポケスロン能力|ポケスロン のうりょく|포켓슬론 능력|宝可梦全能竞技能力|寶可夢競技能力|stats du Pokéathlon|Pokéathlon-Werte|atributos de Pokéathlon|abilità Pokéathlon|atributos do Pokéathlon|statistiky Pokéathlonu
language|言語|げんご|언어|语言|語言|langues|Sprachen|idiomas|lingue|idiomas|jazyky
meta|メタ情報|メタ じょうほう|메타 정보|元数据|中繼資料|métadonnées|Metadaten|metadatos|metadati|metadados|metadata
abilities|特性|とくせい|특성|特性|特性|talents|Fähigkeiten|habilidades|abilità|habilidades|schopnosti
moves|わざ|わざ|기술|招式|招式|capacités|Attacken|movimientos|mosse|golpes|útoky
types|タイプ|タイプ|타입|属性|屬性|types|Typen|tipos|tipi|tipos|typy
stats|能力|のうりょく|능력치|能力值|能力值|stats|Werte|estadísticas|statistiche|atributos|statistiky
effect entries|効果の説明|こうかの せつめい|효과 설명|效果说明|效果說明|description de l'effet|Effektbeschreibung|descripción del efecto|descrizione dell'effetto|descrição do efeito|popis účinku
flavor text entries|図鑑やゲームの説明文|ずかんや ゲームの せつめいぶん|게임 속 설명|游戏内描述|遊戲內描述|descriptions en jeu|Texte im Spiel|descripciones del juego|descrizioni nel gioco|descrições do jogo|texty ze hry
descriptions|説明|せつめい|설명|说明|說明|descriptions|Beschreibungen|descripciones|descrizioni|descrições|popisy
effect changes|効果の変更|こうかの へんこう|효과 변경|效果变更|效果變更|changements d'effet|Effektänderungen|cambios de efecto|modifiche all'effetto|mudanças de efeito|změny účinku
game indices|ゲーム内番号|ゲームない ばんごう|게임 내 번호|游戏编号|遊戲編號|index des jeux|Spielindizes|índices de juego|indici di gioco|índices do jogo|herní indexy
machines|わざマシン|わざ マシン|기술머신|招式学习器|招式學習器|machines|Maschinen|máquinas|macchine|máquinas|stroje
learned by pokemon|覚えるポケモン|おぼえる ポケモン|배우는 포켓몬|可学习的宝可梦|可學習的寶可夢|appris par|erlernbar von|aprendido por|appresa da|aprendido por|umí se naučit
sprites|画像|がぞう|이미지|图像|圖像|sprites|Sprites|sprites|sprite|sprites|obrázky
cries|鳴き声|なきごえ|울음소리|叫声|叫聲|cris|Rufe|gritos|versi|gritos|hlasy
forms|すがた|すがた|모습|形态|形態|formes|Formen|formas|forme|formas|formy
held items|持っている道具|もっている どうぐ|지닌 도구|携带道具|攜帶道具|objets tenus|getragene Items|objetos equipados|strumenti tenuti|itens carregados|nesené předměty
varieties|別のすがた|べつの すがた|다른 모습|其他形态|其他形態|variétés|Varianten|variedades|varietà|variedades|varianty
damage relations|タイプ相性|タイプ あいしょう|타입 상성|属性相性|屬性相剋|affinités|Effektivität|efectividad|efficacia|relações de dano|efektivita
past damage relations|過去のタイプ相性|かこの タイプ あいしょう|이전 타입 상성|以往属性相性|以往屬性相剋|anciennes affinités|frühere Effektivität|efectividad anterior|efficacia passata|relações de dano antigas|dřívější efektivita
past types|過去のタイプ|かこの タイプ|이전 타입|以往属性|以往屬性|anciens types|frühere Typen|tipos anteriores|tipi passati|tipos antigos|dřívější typy
past abilities|過去の特性|かこの とくせい|이전 특성|以往特性|以往特性|anciens talents|frühere Fähigkeiten|habilidades anteriores|abilità passate|habilidades antigas|dřívější schopnosti
past stats|過去の能力|かこの のうりょく|이전 능력치|以往能力值|以往能力值|anciennes stats|frühere Werte|estadísticas anteriores|statistiche passate|atributos antigos|dřívější statistiky
past values|過去の数値|かこの すうち|이전 수치|以往数值|以往數值|anciennes valeurs|frühere Werte|valores anteriores|valori passati|valores antigos|dřívější hodnoty
stat changes|能力の変化|のうりょくの へんか|능력치 변화|能力变化|能力變化|changements de stats|Statusveränderungen|cambios de estadísticas|modifiche alle statistiche|mudanças de atributos|změny statistik
contest combos|コンテストのコンボ|コンテストの コンボ|콘테스트 콤보|大赛连携招式|大賽連攜招式|combos de concours|Wettbewerbs-Kombos|combos de concurso|combo di gara|combos de concurso|soutěžní komba
locations|場所|ばしょ|장소|地点|地點|lieux|Orte|lugares|luoghi|locais|místa
areas|エリア|エリア|구역|区域|區域|zones|Gebiete|zonas|aree|áreas|oblasti
pokemon encounters|出現するポケモン|しゅつげんする ポケモン|출현 포켓몬|出没的宝可梦|出沒的寶可夢|Pokémon rencontrés|vorkommende Pokémon|Pokémon que aparecen|Pokémon incontrabili|Pokémon encontrados|vyskytující se Pokémoni
encounter method rates|出会い方ごとの確率|であいかたごとの かくりつ|방법별 출현율|各方式遭遇率|各方式遭遇率|taux par méthode|Raten nach Methode|probabilidad por método|probabilità per metodo|taxas por método|šance podle způsobu
pokemon entries|登録ポケモン|とうろく ポケモン|등록 포켓몬|收录的宝可梦|收錄的寶可夢|Pokémon répertoriés|erfasste Pokémon|Pokémon registrados|Pokémon registrati|Pokémon registrados|zapsaní Pokémoni
berries|きのみ|きのみ|나무열매|树果|樹果|baies|Beeren|bayas|bacche|frutas|bobule
items|道具|どうぐ|도구|道具|道具|objets|Items|objetos|strumenti|itens|předměty
attributes|性質|せいしつ|속성|特性|特性|attributs|Eigenschaften|atributos|attributi|atributos|vlastnosti
categories|分類|ぶんるい|분류|分类|分類|catégories|Kategorien|categorías|categorie|categorias|kategorie
pokemon details|ポケモン別の詳細|ポケモンべつの しょうさい|포켓몬별 상세|各宝可梦详情|各寶可夢詳情|détails par Pokémon|Details je Pokémon|detalles por Pokémon|dettagli per Pokémon|detalhes por Pokémon|podrobnosti o Pokémonech
version groups|バージョングループ|バージョン グループ|버전 그룹|版本组|版本組|groupes de versions|Editionsgruppen|grupos de versiones|gruppi di versioni|grupos de versões|skupiny verzí
versions|バージョン|バージョン|버전|版本|版本|versions|Editionen|versiones|versioni|versões|verze
regions|地方|ちほう|지방|地区|地區|régions|Regionen|regiones|regioni|regiões|regiony
move learn methods|覚え方|おぼえかた|배우는 방법|学习方式|學習方式|méthodes d'apprentissage|Lernmethoden|métodos de aprendizaje|metodi di apprendimento|métodos de aprendizado|způsoby učení
genera|分類|ぶんるい|분류|分类|分類|catégories|Kategorien|categorías|categorie|categorias|kategorie
egg groups|タマゴグループ|タマゴ グループ|알 그룹|蛋群|蛋群|groupes d'Œuf|Ei-Gruppen|grupos huevo|gruppi uova|grupos de ovos|vaječné skupiny
pokedex numbers|図鑑番号|ずかん ばんごう|도감 번호|图鉴编号|圖鑑編號|numéros de Pokédex|Pokédex-Nummern|números de Pokédex|numeri Pokédex|números na Pokédex|čísla v Pokédexu
evolution details|進化の条件|しんかの じょうけん|진화 조건|进化条件|進化條件|conditions d'évolution|Entwicklungsbedingungen|condiciones de evolución|condizioni evolutive|condições de evolução|podmínky vývoje
flavors|味|あじ|맛|味道|味道|saveurs|Geschmäcker|sabores|sapori|sabores|chutě
affecting moves|影響するわざ|えいきょうする わざ|영향 주는 기술|影响招式|影響招式|capacités concernées|beeinflussende Attacken|movimientos que afectan|mosse che influiscono|golpes que afetam|ovlivňující útoky
affecting natures|影響する性格|えいきょうする せいかく|영향 주는 성격|影响性格|影響性格|natures concernées|beeinflussende Wesen|naturalezas que afectan|nature che influiscono|naturezas que afetam|ovlivňující povahy
affecting items|影響する道具|えいきょうする どうぐ|영향 주는 도구|影响道具|影響道具|objets concernés|beeinflussende Items|objetos que afectan|strumenti che influiscono|itens que afetam|ovlivňující předměty
`;
