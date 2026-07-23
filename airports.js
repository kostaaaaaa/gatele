/*
  GATELE airport database.
  ------------------------
  Add more airports by adding a new line below, in this exact format:

  CODE - Airport Name - City, Region, Country

  - CODE must be exactly 3 letters (the IATA code).
  - The two " - " separators are required.
  - Region is optional (e.g. state/province) but City and Country are not.
  - Blank lines and lines starting with # are ignored.

  That's it — every line you add becomes a new possible daily airport.
  The game reads this file automatically, no other changes needed.

  TODO: Slowly add more and more codes as this is not enough still...
*/

const AIRPORT_DATA = `
YYZ - Toronto Pearson International Airport - Toronto, Ontario, Canada
YVR - Vancouver International Airport - Vancouver, British Columbia, Canada
YUL - Montreal-Trudeau International Airport - Montreal, Quebec, Canada
YYC - Calgary International Airport - Calgary, Alberta, Canada
YOW - Ottawa Macdonald-Cartier International Airport - Ottawa, Ontario, Canada
YWG - Winnipeg James Armstrong Richardson International Airport - Winnipeg, Manitoba, Canada
YHZ - Halifax Stanfield International Airport - Halifax, Nova Scotia, Canada
YEG - Edmonton International Airport - Edmonton, Alberta, Canada
YQB - Quebec City Jean Lesage International Airport - Quebec City, Quebec, Canada
YXE - Saskatoon John G. Diefenbaker International Airport - Saskatoon, Saskatchewan, Canada
YQR - Regina International Airport - Regina, Saskatchewan, Canada
YXU - London International Airport - London, Ontario, Canada
YSJ - Saint John Airport - Saint John, New Brunswick, Canada
YFC - Fredericton International Airport - Fredericton, New Brunswick, Canada
YQM - Greater Moncton International Airport - Moncton, New Brunswick, Canada
YQT - Thunder Bay International Airport - Thunder Bay, Ontario, Canada
YTZ - Billy Bishop Toronto City Airport - Toronto, Ontario, Canada
YXY - Erik Nielsen Whitehorse International Airport - Whitehorse, Yukon, Canada
YZF - Yellowknife Airport - Yellowknife, Northwest Territories, Canada
JFK - John F. Kennedy International Airport - New York, New York, USA
LGA - LaGuardia Airport - New York, New York, USA
EWR - Newark Liberty International Airport - Newark, New Jersey, USA
LAX - Los Angeles International Airport - Los Angeles, California, USA
SFO - San Francisco International Airport - San Francisco, California, USA
ORD - O'Hare International Airport - Chicago, Illinois, USA
ATL - Hartsfield-Jackson Atlanta International Airport - Atlanta, Georgia, USA
DFW - Dallas/Fort Worth International Airport - Dallas, Texas, USA
DEN - Denver International Airport - Denver, Colorado, USA
SEA - Seattle-Tacoma International Airport - Seattle, Washington, USA
MIA - Miami International Airport - Miami, Florida, USA
BOS - Logan International Airport - Boston, Massachusetts, USA
IAD - Washington Dulles International Airport - Washington D.C., USA
DCA - Ronald Reagan Washington National Airport - Washington D.C., USA
PHX - Phoenix Sky Harbor International Airport - Phoenix, Arizona, USA
LAS - Harry Reid International Airport - Las Vegas, Nevada, USA
MCO - Orlando International Airport - Orlando, Florida, USA
IAH - George Bush Intercontinental Airport - Houston, Texas, USA
CLT - Charlotte Douglas International Airport - Charlotte, North Carolina, USA
PHL - Philadelphia International Airport - Philadelphia, Pennsylvania, USA
DTW - Detroit Metropolitan Airport - Detroit, Michigan, USA
MSP - Minneapolis-Saint Paul International Airport - Minneapolis, Minnesota, USA
SAN - San Diego International Airport - San Diego, California, USA
SMF - Sacramento International Airport - Sacramento, California, USA
SJC - Norman Y. Mineta San Jose International Airport - San Jose, California, USA
OAK - Oakland International Airport - Oakland, California, USA
PDX - Portland International Airport - Portland, Oregon, USA
SLC - Salt Lake City International Airport - Salt Lake City, Utah, USA
AUS - Austin-Bergstrom International Airport - Austin, Texas, USA
SAT - San Antonio International Airport - San Antonio, Texas, USA
BNA - Nashville International Airport - Nashville, Tennessee, USA
MSY - Louis Armstrong New Orleans International Airport - New Orleans, Louisiana, USA
RDU - Raleigh-Durham International Airport - Raleigh, North Carolina, USA
CLE - Cleveland Hopkins International Airport - Cleveland, Ohio, USA
CMH - John Glenn Columbus International Airport - Columbus, Ohio, USA
IND - Indianapolis International Airport - Indianapolis, Indiana, USA
MKE - Milwaukee Mitchell International Airport - Milwaukee, Wisconsin, USA
STL - St. Louis Lambert International Airport - St. Louis, Missouri, USA
MCI - Kansas City International Airport - Kansas City, Missouri, USA
PIT - Pittsburgh International Airport - Pittsburgh, Pennsylvania, USA
BUF - Buffalo Niagara International Airport - Buffalo, New York, USA
BDL - Bradley International Airport - Hartford, Connecticut, USA
JAX - Jacksonville International Airport - Jacksonville, Florida, USA
TPA - Tampa International Airport - Tampa, Florida, USA
FLL - Fort Lauderdale-Hollywood International Airport - Fort Lauderdale, Florida, USA
PBI - Palm Beach International Airport - West Palm Beach, Florida, USA
RSW - Southwest Florida International Airport - Fort Myers, Florida, USA
ABQ - Albuquerque International Sunport - Albuquerque, New Mexico, USA
TUS - Tucson International Airport - Tucson, Arizona, USA
ELP - El Paso International Airport - El Paso, Texas, USA
BOI - Boise Airport - Boise, Idaho, USA
GEG - Spokane International Airport - Spokane, Washington, USA
RNO - Reno-Tahoe International Airport - Reno, Nevada, USA
ANC - Ted Stevens Anchorage International Airport - Anchorage, Alaska, USA
FAI - Fairbanks International Airport - Fairbanks, Alaska, USA
JNU - Juneau International Airport - Juneau, Alaska, USA
HNL - Daniel K. Inouye International Airport - Honolulu, Hawaii, USA
OGG - Kahului Airport - Maui, Hawaii, USA
KOA - Ellison Onizuka Kona International Airport - Kona, Hawaii, USA
LIH - Lihue Airport - Kauai, Hawaii, USA
CUN - Cancun International Airport - Cancun, Quintana Roo, Mexico
MEX - Mexico City International Airport - Mexico City, Mexico
GDL - Miguel Hidalgo y Costilla Guadalajara International Airport - Guadalajara, Mexico
MTY - General Mariano Escobedo International Airport - Monterrey, Mexico
TIJ - General Abelardo L. Rodriguez International Airport - Tijuana, Mexico
PVR - Licenciado Gustavo Diaz Ordaz International Airport - Puerto Vallarta, Mexico
SJD - Los Cabos International Airport - San Jose del Cabo, Mexico
MID - Manuel Crescencio Rejon International Airport - Merida, Mexico
OAX - Xoxocotlan International Airport - Oaxaca, Mexico
BZE - Philip S. W. Goldson International Airport - Belize City, Belize
SAP - Ramon Villeda Morales International Airport - San Pedro Sula, Honduras
TGU - Toncontin International Airport - Tegucigalpa, Honduras
MGA - Augusto C. Sandino International Airport - Managua, Nicaragua
SJO - Juan Santamaria International Airport - San Jose, Costa Rica
LIR - Daniel Oduber Quiros International Airport - Liberia, Costa Rica
PTY - Tocumen International Airport - Panama City, Panama
GUA - La Aurora International Airport - Guatemala City, Guatemala
HAV - Jose Marti International Airport - Havana, Cuba
SJU - Luis Munoz Marin International Airport - San Juan, Puerto Rico
NAS - Lynden Pindling International Airport - Nassau, Bahamas
MBJ - Sangster International Airport - Montego Bay, Jamaica
KIN - Norman Manley International Airport - Kingston, Jamaica
PUJ - Punta Cana International Airport - Punta Cana, Dominican Republic
SDQ - Las Americas International Airport - Santo Domingo, Dominican Republic
PAP - Toussaint Louverture International Airport - Port-au-Prince, Haiti
AUA - Queen Beatrix International Airport - Oranjestad, Aruba
CUR - Hato International Airport - Willemstad, Curacao
SXM - Princess Juliana International Airport - Sint Maarten
ANU - V.C. Bird International Airport - St. John's, Antigua and Barbuda
BGI - Grantley Adams International Airport - Bridgetown, Barbados
POS - Piarco International Airport - Port of Spain, Trinidad and Tobago
GND - Maurice Bishop International Airport - St. George's, Grenada
GRU - Sao Paulo-Guarulhos International Airport - Sao Paulo, Brazil
GIG - Rio de Janeiro-Galeao International Airport - Rio de Janeiro, Brazil
BSB - Brasilia International Airport - Brasilia, Brazil
FOR - Pinto Martins International Airport - Fortaleza, Brazil
REC - Recife/Guararapes International Airport - Recife, Brazil
SSA - Deputado Luis Eduardo Magalhaes International Airport - Salvador, Brazil
POA - Salgado Filho International Airport - Porto Alegre, Brazil
CWB - Afonso Pena International Airport - Curitiba, Brazil
MAO - Eduardo Gomes International Airport - Manaus, Brazil
BEL - Val de Cans International Airport - Belem, Brazil
EZE - Ministro Pistarini International Airport - Buenos Aires, Argentina
COR - Ingeniero Ambrosio Taravella Airport - Cordoba, Argentina
MDZ - El Plumerillo Airport - Mendoza, Argentina
BOG - El Dorado International Airport - Bogota, Colombia
MDE - Jose Maria Cordova International Airport - Medellin, Colombia
CTG - Rafael Nunez International Airport - Cartagena, Colombia
CLO - Alfonso Bonilla Aragon International Airport - Cali, Colombia
LIM - Jorge Chavez International Airport - Lima, Peru
SCL - Arturo Merino Benitez International Airport - Santiago, Chile
UIO - Mariscal Sucre International Airport - Quito, Ecuador
GYE - Jose Joaquin de Olmedo International Airport - Guayaquil, Ecuador
ASU - Silvio Pettirossi International Airport - Asuncion, Paraguay
MVD - Carrasco International Airport - Montevideo, Uruguay
LPB - El Alto International Airport - La Paz, Bolivia
VVI - Viru Viru International Airport - Santa Cruz, Bolivia
CCS - Simon Bolivar International Airport - Caracas, Venezuela
LHR - Heathrow Airport - London, England
LGW - Gatwick Airport - London, England
STN - Stansted Airport - London, England
LTN - Luton Airport - London, England
LCY - London City Airport - London, England
MAN - Manchester Airport - Manchester, England
EDI - Edinburgh Airport - Edinburgh, Scotland
GLA - Glasgow Airport - Glasgow, Scotland
BHX - Birmingham Airport - Birmingham, England
NCL - Newcastle Airport - Newcastle, England
BRS - Bristol Airport - Bristol, England
DUB - Dublin Airport - Dublin, Ireland
CDG - Charles de Gaulle Airport - Paris, France
ORY - Orly Airport - Paris, France
NCE - Nice Cote d'Azur Airport - Nice, France
LYS - Lyon-Saint Exupery Airport - Lyon, France
MRS - Marseille Provence Airport - Marseille, France
TLS - Toulouse-Blagnac Airport - Toulouse, France
BOD - Bordeaux-Merignac Airport - Bordeaux, France
NTE - Nantes Atlantique Airport - Nantes, France
FRA - Frankfurt Airport - Frankfurt, Germany
MUC - Munich Airport - Munich, Germany
BER - Berlin Brandenburg Airport - Berlin, Germany
HAM - Hamburg Airport - Hamburg, Germany
DUS - Dusseldorf Airport - Dusseldorf, Germany
STR - Stuttgart Airport - Stuttgart, Germany
CGN - Cologne Bonn Airport - Cologne, Germany
AMS - Amsterdam Schiphol Airport - Amsterdam, Netherlands
RTM - Rotterdam The Hague Airport - Rotterdam, Netherlands
BRU - Brussels Airport - Brussels, Belgium
LUX - Luxembourg Airport - Luxembourg City, Luxembourg
GVA - Geneva Airport - Geneva, Switzerland
ZRH - Zurich Airport - Zurich, Switzerland
VIE - Vienna International Airport - Vienna, Austria
MAD - Adolfo Suarez Madrid-Barajas Airport - Madrid, Spain
BCN - Barcelona-El Prat Airport - Barcelona, Spain
AGP - Malaga-Costa del Sol Airport - Malaga, Spain
VLC - Valencia Airport - Valencia, Spain
SVQ - Seville Airport - Seville, Spain
IBZ - Ibiza Airport - Ibiza, Spain
PMI - Palma de Mallorca Airport - Palma, Spain
LIS - Humberto Delgado Airport - Lisbon, Portugal
OPO - Francisco Sa Carneiro Airport - Porto, Portugal
FAO - Faro Airport - Faro, Portugal
FCO - Leonardo da Vinci-Fiumicino Airport - Rome, Italy
MXP - Milan Malpensa Airport - Milan, Italy
LIN - Milan Linate Airport - Milan, Italy
VCE - Venice Marco Polo Airport - Venice, Italy
NAP - Naples International Airport - Naples, Italy
BLQ - Bologna Guglielmo Marconi Airport - Bologna, Italy
CTA - Catania-Fontanarossa Airport - Catania, Italy
PMO - Palermo Airport - Palermo, Italy
CPH - Copenhagen Airport - Copenhagen, Denmark
ARN - Stockholm Arlanda Airport - Stockholm, Sweden
OSL - Oslo Airport - Oslo, Norway
HEL - Helsinki-Vantaa Airport - Helsinki, Finland
KEF - Keflavik International Airport - Reykjavik, Iceland
WAW - Warsaw Chopin Airport - Warsaw, Poland
KRK - John Paul II International Airport - Krakow, Poland
GDN - Gdansk Lech Walesa Airport - Gdansk, Poland
PRG - Vaclav Havel Airport Prague - Prague, Czech Republic
BUD - Budapest Ferenc Liszt International Airport - Budapest, Hungary
ATH - Athens International Airport - Athens, Greece
OTP - Henri Coanda International Airport - Bucharest, Romania
SOF - Sofia Airport - Sofia, Bulgaria
ZAG - Zagreb Airport - Zagreb, Croatia
LJU - Ljubljana Airport - Ljubljana, Slovenia
BEG - Belgrade Nikola Tesla Airport - Belgrade, Serbia
TIA - Tirana International Airport - Tirana, Albania
VNO - Vilnius Airport - Vilnius, Lithuania
RIX - Riga International Airport - Riga, Latvia
TLL - Tallinn Airport - Tallinn, Estonia
IST - Istanbul Airport - Istanbul, Turkey
SAW - Sabiha Gokcen International Airport - Istanbul, Turkey
SVO - Sheremetyevo International Airport - Moscow, Russia
DME - Domodedovo International Airport - Moscow, Russia
LED - Pulkovo Airport - St. Petersburg, Russia
KBP - Boryspil International Airport - Kyiv, Ukraine
MSQ - Minsk National Airport - Minsk, Belarus
TBS - Tbilisi International Airport - Tbilisi, Georgia
EVN - Zvartnots International Airport - Yerevan, Armenia
GYD - Heydar Aliyev International Airport - Baku, Azerbaijan
ALA - Almaty International Airport - Almaty, Kazakhstan
TAS - Islam Karimov Tashkent International Airport - Tashkent, Uzbekistan
DXB - Dubai International Airport - Dubai, UAE
AUH - Abu Dhabi International Airport - Abu Dhabi, UAE
SHJ - Sharjah International Airport - Sharjah, UAE
DOH - Hamad International Airport - Doha, Qatar
BAH - Bahrain International Airport - Manama, Bahrain
KWI - Kuwait International Airport - Kuwait City, Kuwait
RUH - King Khalid International Airport - Riyadh, Saudi Arabia
JED - King Abdulaziz International Airport - Jeddah, Saudi Arabia
MED - Prince Mohammad Bin Abdulaziz Airport - Medina, Saudi Arabia
MCT - Muscat International Airport - Muscat, Oman
AMM - Queen Alia International Airport - Amman, Jordan
BEY - Beirut-Rafic Hariri International Airport - Beirut, Lebanon
TLV - Ben Gurion Airport - Tel Aviv, Israel
CAI - Cairo International Airport - Cairo, Egypt
HRG - Hurghada International Airport - Hurghada, Egypt
CMN - Mohammed V International Airport - Casablanca, Morocco
RAK - Marrakesh Menara Airport - Marrakesh, Morocco
ALG - Houari Boumediene Airport - Algiers, Algeria
TUN - Tunis-Carthage International Airport - Tunis, Tunisia
TIP - Mitiga International Airport - Tripoli, Libya
KRT - Khartoum International Airport - Khartoum, Sudan
ADD - Bole International Airport - Addis Ababa, Ethiopia
NBO - Jomo Kenyatta International Airport - Nairobi, Kenya
DAR - Julius Nyerere International Airport - Dar es Salaam, Tanzania
ZNZ - Abeid Amani Karume International Airport - Zanzibar City, Tanzania
EBB - Entebbe International Airport - Entebbe, Uganda
KGL - Kigali International Airport - Kigali, Rwanda
ADS - Addis Ababa Bole - Addis Ababa, Ethiopia
LOS - Murtala Muhammed International Airport - Lagos, Nigeria
ABV - Nnamdi Azikiwe International Airport - Abuja, Nigeria
ACC - Kotoka International Airport - Accra, Ghana
ABJ - Felix Houphouet-Boigny International Airport - Abidjan, Ivory Coast
DKR - Blaise Diagne International Airport - Dakar, Senegal
BJL - Banjul International Airport - Banjul, Gambia
COO - Cadjehoun Airport - Cotonou, Benin
LBV - Leon-Mba International Airport - Libreville, Gabon
DLA - Douala International Airport - Douala, Cameroon
FIH - N'djili Airport - Kinshasa, DR Congo
LAD - Quatro de Fevereiro Airport - Luanda, Angola
JNB - O.R. Tambo International Airport - Johannesburg, South Africa
CPT - Cape Town International Airport - Cape Town, South Africa
DUR - King Shaka International Airport - Durban, South Africa
WDH - Hosea Kutako International Airport - Windhoek, Namibia
GBE - Sir Seretse Khama International Airport - Gaborone, Botswana
LUN - Kenneth Kaunda International Airport - Lusaka, Zambia
HRE - Robert Gabriel Mugabe International Airport - Harare, Zimbabwe
TNR - Ivato International Airport - Antananarivo, Madagascar
MRU - Sir Seewoosagur Ramgoolam International Airport - Plaisance, Mauritius
SEZ - Seychelles International Airport - Mahe, Seychelles
DEL - Indira Gandhi International Airport - New Delhi, India
BOM - Chhatrapati Shivaji Maharaj International Airport - Mumbai, India
BLR - Kempegowda International Airport - Bengaluru, India
MAA - Chennai International Airport - Chennai, India
CCU - Netaji Subhas Chandra Bose International Airport - Kolkata, India
HYD - Rajiv Gandhi International Airport - Hyderabad, India
AMD - Sardar Vallabhbhai Patel International Airport - Ahmedabad, India
GOI - Goa International Airport - Goa, India
COK - Cochin International Airport - Kochi, India
PNQ - Pune Airport - Pune, India
KTM - Tribhuvan International Airport - Kathmandu, Nepal
DAC - Hazrat Shahjalal International Airport - Dhaka, Bangladesh
CMB - Bandaranaike International Airport - Colombo, Sri Lanka
MLE - Velana International Airport - Male, Maldives
ISB - Islamabad International Airport - Islamabad, Pakistan
KHI - Jinnah International Airport - Karachi, Pakistan
LHE - Allama Iqbal International Airport - Lahore, Pakistan
KBL - Hamid Karzai International Airport - Kabul, Afghanistan
HKG - Hong Kong International Airport - Hong Kong
ICN - Incheon International Airport - Seoul, South Korea
GMP - Gimpo International Airport - Seoul, South Korea
PUS - Gimhae International Airport - Busan, South Korea
CJU - Jeju International Airport - Jeju, South Korea
PEK - Beijing Capital International Airport - Beijing, China
PKX - Beijing Daxing International Airport - Beijing, China
PVG - Shanghai Pudong International Airport - Shanghai, China
SHA - Shanghai Hongqiao International Airport - Shanghai, China
CAN - Guangzhou Baiyun International Airport - Guangzhou, China
SZX - Shenzhen Bao'an International Airport - Shenzhen, China
CTU - Chengdu Shuangliu International Airport - Chengdu, China
XIY - Xi'an Xianyang International Airport - Xi'an, China
KMG - Kunming Changshui International Airport - Kunming, China
HGH - Hangzhou Xiaoshan International Airport - Hangzhou, China
NKG - Nanjing Lukou International Airport - Nanjing, China
WUH - Wuhan Tianhe International Airport - Wuhan, China
XMN - Xiamen Gaoqi International Airport - Xiamen, China
URC - Urumqi Diwopu International Airport - Urumqi, China
TPE - Taiwan Taoyuan International Airport - Taipei, Taiwan
TSA - Taipei Songshan Airport - Taipei, Taiwan
KHH - Kaohsiung International Airport - Kaohsiung, Taiwan
NRT - Narita International Airport - Tokyo, Japan
HND - Haneda Airport - Tokyo, Japan
KIX - Kansai International Airport - Osaka, Japan
NGO - Chubu Centrair International Airport - Nagoya, Japan
FUK - Fukuoka Airport - Fukuoka, Japan
CTS - New Chitose Airport - Sapporo, Japan
OKA - Naha Airport - Okinawa, Japan
SDJ - Sendai Airport - Sendai, Japan
BKK - Suvarnabhumi Airport - Bangkok, Thailand
DMK - Don Mueang International Airport - Bangkok, Thailand
HKT - Phuket International Airport - Phuket, Thailand
CNX - Chiang Mai International Airport - Chiang Mai, Thailand
KUL - Kuala Lumpur International Airport - Kuala Lumpur, Malaysia
PEN - Penang International Airport - Penang, Malaysia
BKI - Kota Kinabalu International Airport - Kota Kinabalu, Malaysia
CGK - Soekarno-Hatta International Airport - Jakarta, Indonesia
DPS - Ngurah Rai International Airport - Denpasar, Bali, Indonesia
SUB - Juanda International Airport - Surabaya, Indonesia
UPG - Sultan Hasanuddin International Airport - Makassar, Indonesia
MNL - Ninoy Aquino International Airport - Manila, Philippines
CEB - Mactan-Cebu International Airport - Cebu, Philippines
DVO - Francisco Bangoy International Airport - Davao, Philippines
SGN - Tan Son Nhat International Airport - Ho Chi Minh City, Vietnam
HAN - Noi Bai International Airport - Hanoi, Vietnam
DAD - Da Nang International Airport - Da Nang, Vietnam
RGN - Yangon International Airport - Yangon, Myanmar
VTE - Wattay International Airport - Vientiane, Laos
PNH - Phnom Penh International Airport - Phnom Penh, Cambodia
REP - Angkor International Airport - Siem Reap, Cambodia
SIN - Singapore Changi Airport - Singapore
SYD - Sydney Kingsford Smith Airport - Sydney, New South Wales, Australia
MEL - Melbourne Airport - Melbourne, Victoria, Australia
BNE - Brisbane Airport - Brisbane, Queensland, Australia
PER - Perth Airport - Perth, Western Australia, Australia
ADL - Adelaide Airport - Adelaide, South Australia, Australia
CNS - Cairns Airport - Cairns, Queensland, Australia
OOL - Gold Coast Airport - Gold Coast, Queensland, Australia
HBA - Hobart Airport - Hobart, Tasmania, Australia
DRW - Darwin International Airport - Darwin, Northern Territory, Australia
CBR - Canberra Airport - Canberra, Australian Capital Territory, Australia
AKL - Auckland Airport - Auckland, New Zealand
WLG - Wellington International Airport - Wellington, New Zealand
CHC - Christchurch International Airport - Christchurch, New Zealand
ZQN - Queenstown Airport - Queenstown, New Zealand
NAN - Nadi International Airport - Nadi, Fiji
POM - Jacksons International Airport - Port Moresby, Papua New Guinea
NOU - La Tontouta International Airport - Noumea, New Caledonia
APW - Faleolo International Airport - Apia, Samoa
TBU - Fua'amotu International Airport - Nuku'alofa, Tonga
SUV - Nausori International Airport - Suva, Fiji
OMA - Eppley Airfield - Omaha, Nebraska, USA
ICT - Wichita Dwight D. Eisenhower National Airport - Wichita, Kansas, USA
TUL - Tulsa International Airport - Tulsa, Oklahoma, USA
OKC - Will Rogers World Airport - Oklahoma City, Oklahoma, USA
LIT - Bill and Hillary Clinton National Airport - Little Rock, Arkansas, USA
JAN - Jackson-Medgar Wiley Evers International Airport - Jackson, Mississippi, USA
BHM - Birmingham-Shuttlesworth International Airport - Birmingham, Alabama, USA
HSV - Huntsville International Airport - Huntsville, Alabama, USA
GSP - Greenville-Spartanburg International Airport - Greenville, South Carolina, USA
SAV - Savannah/Hilton Head International Airport - Savannah, Georgia, USA
CHS - Charleston International Airport - Charleston, South Carolina, USA
GSO - Piedmont Triad International Airport - Greensboro, North Carolina, USA
ORF - Norfolk International Airport - Norfolk, Virginia, USA
RIC - Richmond International Airport - Richmond, Virginia, USA
ROA - Roanoke-Blacksburg Regional Airport - Roanoke, Virginia, USA
SYR - Syracuse Hancock International Airport - Syracuse, New York, USA
ROC - Greater Rochester International Airport - Rochester, New York, USA
ALB - Albany International Airport - Albany, New York, USA
PWM - Portland International Jetport - Portland, Maine, USA
BGR - Bangor International Airport - Bangor, Maine, USA
BTV - Burlington International Airport - Burlington, Vermont, USA
PVD - T. F. Green International Airport - Providence, Rhode Island, USA
EYW - Key West International Airport - Key West, Florida, USA
SRQ - Sarasota-Bradenton International Airport - Sarasota, Florida, USA
PNS - Pensacola International Airport - Pensacola, Florida, USA
TLH - Tallahassee International Airport - Tallahassee, Florida, USA
AVL - Asheville Regional Airport - Asheville, North Carolina, USA
TYS - McGhee Tyson Airport - Knoxville, Tennessee, USA
CHA - Chattanooga Metropolitan Airport - Chattanooga, Tennessee, USA
FAT - Fresno Yosemite International Airport - Fresno, California, USA
BUR - Hollywood Burbank Airport - Burbank, California, USA
ONT - Ontario International Airport - Ontario, California, USA
SNA - John Wayne Airport - Santa Ana, California, USA
LGB - Long Beach Airport - Long Beach, California, USA
PSP - Palm Springs International Airport - Palm Springs, California, USA
SBA - Santa Barbara Municipal Airport - Santa Barbara, California, USA
EUG - Eugene Airport - Eugene, Oregon, USA
BZN - Bozeman Yellowstone International Airport - Bozeman, Montana, USA
MSO - Missoula Montana Airport - Missoula, Montana, USA
BIL - Billings Logan International Airport - Billings, Montana, USA
FAR - Hector International Airport - Fargo, North Dakota, USA
BIS - Bismarck Municipal Airport - Bismarck, North Dakota, USA
RAP - Rapid City Regional Airport - Rapid City, South Dakota, USA
COS - Colorado Springs Airport - Colorado Springs, Colorado, USA
ASE - Aspen/Pitkin County Airport - Aspen, Colorado, USA
EGE - Eagle County Regional Airport - Vail, Colorado, USA
FLG - Flagstaff Pulliam Airport - Flagstaff, Arizona, USA
YUM - Yuma International Airport - Yuma, Arizona, USA
BLI - Bellingham International Airport - Bellingham, Washington, USA
YGK - Kingston Norman Rogers Airport - Kingston, Ontario, Canada
YXX - Abbotsford International Airport - Abbotsford, British Columbia, Canada
YKF - Region of Waterloo International Airport - Waterloo, Ontario, Canada
YHM - John C. Munro Hamilton International Airport - Hamilton, Ontario, Canada
YQG - Windsor International Airport - Windsor, Ontario, Canada
YTS - Timmins Victor M. Power Airport - Timmins, Ontario, Canada
YAM - Sault Ste. Marie Airport - Sault Ste. Marie, Ontario, Canada
YQY - Sydney Airport - Sydney, Nova Scotia, Canada
YDF - Deer Lake Regional Airport - Deer Lake, Newfoundland and Labrador, Canada
YYT - St. John's International Airport - St. John's, Newfoundland and Labrador, Canada
YQX - Gander International Airport - Gander, Newfoundland and Labrador, Canada
YFB - Iqaluit Airport - Iqaluit, Nunavut, Canada
SLU - George F. L. Charles Airport - Castries, St. Lucia
UVF - Hewanorra International Airport - Vieux Fort, St. Lucia
GCM - Owen Roberts International Airport - George Town, Cayman Islands
PLS - Providenciales International Airport - Providenciales, Turks and Caicos
GGT - Exuma International Airport - Great Exuma, Bahamas
FPO - Grand Bahama International Airport - Freeport, Bahamas
TAB - A.N.R. Robinson International Airport - Tobago
CAY - Felix Eboue Airport - Cayenne, French Guiana
PBM - Johan Adolf Pengel International Airport - Paramaribo, Suriname
GEO - Cheddi Jagan International Airport - Georgetown, Guyana
FLN - Hercilio Luz International Airport - Florianopolis, Brazil
NAT - Governador Aluizio Alves International Airport - Natal, Brazil
MCZ - Zumbi dos Palmares International Airport - Maceio, Brazil
AJU - Santa Maria Airport - Aracaju, Brazil
SLZ - Marechal Cunha Machado International Airport - Sao Luis, Brazil
JPA - Presidente Castro Pinto International Airport - Joao Pessoa, Brazil
CGR - Campo Grande International Airport - Campo Grande, Brazil
IGU - Foz do Iguacu International Airport - Foz do Iguacu, Brazil
BAQ - Ernesto Cortissoz International Airport - Barranquilla, Colombia
IQQ - Diego Aracena International Airport - Iquique, Chile
ANF - Cerro Moreno International Airport - Antofagasta, Chile
PMC - El Tepual Airport - Puerto Montt, Chile
IPC - Mataveri International Airport - Easter Island, Chile
BRC - San Carlos de Bariloche Airport - Bariloche, Argentina
USH - Malvinas Argentinas Airport - Ushuaia, Argentina
SLA - Martin Miguel de Guemes International Airport - Salta, Argentina
TUC - Teniente Benjamin Matienzo International Airport - Tucuman, Argentina
BIO - Bilbao Airport - Bilbao, Spain
SCQ - Santiago-Rosalia de Castro Airport - Santiago de Compostela, Spain
FUE - Fuerteventura Airport - Fuerteventura, Spain
TFS - Tenerife South Airport - Tenerife, Spain
TFN - Tenerife North Airport - Tenerife, Spain
LPA - Gran Canaria Airport - Las Palmas, Spain
ACE - Lanzarote Airport - Lanzarote, Spain
GRO - Girona-Costa Brava Airport - Girona, Spain
FNC - Madeira Airport - Funchal, Portugal
BOJ - Burgas Airport - Burgas, Bulgaria
VAR - Varna Airport - Varna, Bulgaria
CLJ - Cluj-Napoca International Airport - Cluj-Napoca, Romania
IAS - Iasi International Airport - Iasi, Romania
TGD - Podgorica Airport - Podgorica, Montenegro
TIV - Tivat Airport - Tivat, Montenegro
SPU - Split Airport - Split, Croatia
DBV - Dubrovnik Airport - Dubrovnik, Croatia
RJK - Rijeka Airport - Rijeka, Croatia
KGS - Kos International Airport - Kos, Greece
RHO - Rhodes International Airport - Rhodes, Greece
HER - Heraklion International Airport - Heraklion, Crete, Greece
CHQ - Chania International Airport - Chania, Crete, Greece
JTR - Santorini Airport - Santorini, Greece
JMK - Mykonos Airport - Mykonos, Greece
CFU - Corfu International Airport - Corfu, Greece
SKG - Thessaloniki Airport - Thessaloniki, Greece
BRI - Bari Karol Wojtyla Airport - Bari, Italy
CAG - Cagliari Elmas Airport - Cagliari, Italy
AHO - Alghero-Fertilia Airport - Alghero, Italy
GOA - Genoa Cristoforo Colombo Airport - Genoa, Italy
TRS - Trieste Airport - Trieste, Italy
VRN - Verona Villafranca Airport - Verona, Italy
PSA - Pisa International Airport - Pisa, Italy
FLR - Florence Airport - Florence, Italy
SUF - Lamezia Terme International Airport - Lamezia Terme, Italy
EBL - Erbil International Airport - Erbil, Iraq
BGW - Baghdad International Airport - Baghdad, Iraq
NJF - Al Najaf International Airport - Najaf, Iraq
BSR - Basra International Airport - Basra, Iraq
IKA - Imam Khomeini International Airport - Tehran, Iran
THR - Mehrabad International Airport - Tehran, Iran
SYZ - Shiraz Shahid Dastghaib International Airport - Shiraz, Iran
MHD - Mashhad International Airport - Mashhad, Iran
TBZ - Tabriz International Airport - Tabriz, Iran
ISF - Isfahan International Airport - Isfahan, Iran
ELS - East London Airport - East London, South Africa
PLZ - Gqeberha Airport - Gqeberha, South Africa
BFN - Bram Fischer International Airport - Bloemfontein, South Africa
MPM - Maputo International Airport - Maputo, Mozambique
ASM - Asmara International Airport - Asmara, Eritrea
JIB - Djibouti-Ambouli Airport - Djibouti City, Djibouti
MGQ - Aden Adde International Airport - Mogadishu, Somalia
HGA - Hargeisa International Airport - Hargeisa, Somaliland
NDJ - N'Djamena International Airport - N'Djamena, Chad
BGF - Bangui M'Poko International Airport - Bangui, Central African Republic
CKY - Conakry International Airport - Conakry, Guinea
FNA - Lungi International Airport - Freetown, Sierra Leone
ROB - Roberts International Airport - Monrovia, Liberia
SSG - Malabo International Airport - Malabo, Equatorial Guinea
BZV - Maya-Maya Airport - Brazzaville, Republic of the Congo
PNR - Pointe-Noire Airport - Pointe-Noire, Republic of the Congo
BJM - Bujumbura International Airport - Bujumbura, Burundi
SHE - Shenyang Taoxian International Airport - Shenyang, China
DLC - Dalian Zhoushuizi International Airport - Dalian, China
TAO - Qingdao Liuting International Airport - Qingdao, China
TYN - Taiyuan Wusu International Airport - Taiyuan, China
CGQ - Changchun Longjia International Airport - Changchun, China
HET - Hohhot Baita International Airport - Hohhot, China
LHW - Lanzhou Zhongchuan International Airport - Lanzhou, China
INC - Yinchuan Hedong International Airport - Yinchuan, China
XNN - Xining Caojiabu Airport - Xining, China
KWL - Guilin Liangjiang International Airport - Guilin, China
NNG - Nanning Wuxu International Airport - Nanning, China
KWE - Guiyang Longdongbao International Airport - Guiyang, China
CSX - Changsha Huanghua International Airport - Changsha, China
FOC - Fuzhou Changle International Airport - Fuzhou, China
HAK - Haikou Meilan International Airport - Haikou, China
SYX - Sanya Phoenix International Airport - Sanya, China
JAI - Jaipur International Airport - Jaipur, India
LKO - Chaudhary Charan Singh International Airport - Lucknow, India
PAT - Jay Prakash Narayan Airport - Patna, India
IXC - Chandigarh International Airport - Chandigarh, India
ATQ - Sri Guru Ram Dass Jee International Airport - Amritsar, India
NAG - Dr. Babasaheb Ambedkar International Airport - Nagpur, India
IDR - Devi Ahilyabai Holkar Airport - Indore, India
BHO - Raja Bhoj International Airport - Bhopal, India
VNS - Lal Bahadur Shastri International Airport - Varanasi, India
IXR - Birsa Munda Airport - Ranchi, India
GAU - Lokpriya Gopinath Bordoloi International Airport - Guwahati, India
TRV - Trivandrum International Airport - Thiruvananthapuram, India
IXM - Madurai Airport - Madurai, India
VTZ - Visakhapatnam International Airport - Visakhapatnam, India
RPR - Swami Vivekananda Airport - Raipur, India
LBU - Labuan Airport - Labuan, Malaysia
SBW - Sibu Airport - Sibu, Malaysia
TWU - Tawau Airport - Tawau, Malaysia
AOR - Sultan Abdul Halim Airport - Alor Setar, Malaysia
JHB - Senai International Airport - Johor Bahru, Malaysia
LOP - Lombok International Airport - Lombok, Indonesia
JOG - Adisutjipto International Airport - Yogyakarta, Indonesia
SRG - Ahmad Yani International Airport - Semarang, Indonesia
BDO - Husein Sastranegara International Airport - Bandung, Indonesia
PLM - Sultan Mahmud Badaruddin II International Airport - Palembang, Indonesia
PKU - Sultan Syarif Kasim II International Airport - Pekanbaru, Indonesia
BTH - Hang Nadim International Airport - Batam, Indonesia
BCD - Bacolod-Silay International Airport - Bacolod, Philippines
KLO - Kalibo International Airport - Kalibo, Philippines
TAG - Tagbilaran Airport - Tagbilaran, Philippines
PPS - Puerto Princesa International Airport - Puerto Princesa, Philippines
ZAM - Zamboanga International Airport - Zamboanga, Philippines
CGY - Laguindingan Airport - Cagayan de Oro, Philippines
KMJ - Kumamoto Airport - Kumamoto, Japan
TOY - Toyama Airport - Toyama, Japan
MYJ - Matsuyama Airport - Matsuyama, Japan
TAK - Takamatsu Airport - Takamatsu, Japan
KWJ - Gwangju Airport - Gwangju, South Korea
USN - Ulsan Airport - Ulsan, South Korea
FRU - Manas International Airport - Bishkek, Kyrgyzstan
DYU - Dushanbe International Airport - Dushanbe, Tajikistan
ASB - Ashgabat International Airport - Ashgabat, Turkmenistan
NQZ - Nursultan Nazarbayev International Airport - Astana, Kazakhstan
LAE - Nadzab Airport - Lae, Papua New Guinea
RAR - Rarotonga International Airport - Rarotonga, Cook Islands
PPT - Faa'a International Airport - Papeete, Tahiti, French Polynesia
HIR - Honiara International Airport - Honiara, Solomon Islands
TRW - Bonriki International Airport - Tarawa, Kiribati
MAJ - Marshall Islands International Airport - Majuro, Marshall Islands
FUN - Funafuti International Airport - Funafuti, Tuvalu
INU - Nauru International Airport - Yaren, Nauru
GUM - Antonio B. Won Pat International Airport - Hagatna, Guam
SPN - Saipan International Airport - Saipan, Northern Mariana Islands
PPG - Pago Pago International Airport - Pago Pago, American Samoa
`;

function parseAirportData(raw) {
  return raw
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0 && !line.startsWith("#"))
    .map(line => {
      const parts = line.split(" - ");
      const code = (parts[0] || "").trim().toUpperCase();
      const name = (parts[1] || "").trim();
      const loc = parts.slice(2).join(" - ").trim();
      return { code, name, loc };
    })
    .filter(a => /^[A-Z]{3}$/.test(a.code) && a.name && a.loc);
}

const AIRPORTS = parseAirportData(AIRPORT_DATA);
