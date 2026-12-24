// Set format: id | title | line | year | note, then one row per item: number|name|detail|type (type defaults to figure)
const RAW = `
@fp1|Fighter Pods Series 1|Fighter Pods|2012|
1-1|Sandtrooper|gun up
1-2|Han Solo|in carbonite
1-3|Jango Fett|2 pistols down
1-4|Sandtrooper|big rifle
1-5|Bossk
1-6|Snowtrooper|gun down
1-7|Luke Skywalker|Jedi Knight
1-8|Padmé Amidala|arena
1-9|Jek Porkins
1-10|Darth Vader|unmasked
1-11|Jabba the Hutt
1-12|Boba Fett|wrist
1-13|Clone Trooper|Episode III, gun down
1-14|Clone Pilot|pistols
1-15|Snowtrooper|gun up
1-16|Emperor Palpatine|Force hands
1-17|R2-D2|standing straight, 2 legs
1-18|Kit Fisto
1-19|Lando Calrissian|Bespin
1-20|Clone Commander Cody|pointing gun
1-21|Imperial Guard|hands on staff
1-22|Stormtrooper|kneeling
1-23|Aayla Secura|saber down
1-24|Clone Trooper|pointing gun
1-25|Snowtrooper|big rifle
1-26|Chewbacca|running
1-27|Obi-Wan Kenobi|Episode I, saber up
1-28|TIE Pilot|fist
1-29|Jango Fett|pointing gun
1-30|R2-D2|tilted
1-31|Darth Vader|Force wave; blind pack exclusive
1-32|Boba Fett|gun down; blind pack exclusive
1-33|Clone Trooper|blaster; blind pack exclusive
1-34|Yoda|Force gesture; blind pack exclusive
1-35|Chewbacca|wrench; blind pack exclusive
1-36|Stormtrooper|blind pack exclusive
1-37|Chewbacca|crossbow; Millennium Falcon 8-pack
1-38|C-3PO|hand out; Millennium Falcon 8-pack
1-39|Darth Maul|double saber; Sith Infiltrator 8-pack
1-40|Qui-Gon Jinn|Force wave; Sith Infiltrator 8-pack
1-41|Anakin Skywalker|Clone Wars; Jedi Starfighter 12-pack
1-42|Captain Rex|pistols; Jedi Starfighter 12-pack
1-43|Luke Skywalker|Stormtrooper disguise; Millennium Falcon 12-pack
1-44|Han Solo|Stormtrooper disguise; Millennium Falcon 12-pack
1-45|Darth Vader|saber swing; Hoth 16-pack
1-46|Snowtrooper|pointing gun; Hoth 16-pack
1-47|Han Solo|Hoth; Hoth 16-pack
1-48|Yoda|hands on cane; Hoth 16-pack
|AT-AT|Hoth 16-pack|vehicle
|Snowspeeder|Hoth 16-pack|vehicle
|Jedi Starfighter (yellow)|Jedi Starfighter 12-pack|vehicle
|Millennium Falcon (small)|8-pack|vehicle
|Millennium Falcon (large)|12-pack|vehicle
|Sith Infiltrator|8-pack|vehicle
@fp2|Fighter Pods Series 2|Fighter Pods|2012|The official checklist swaps the names of 2-22 and 2-29, according to Galactic Hunter. The names here follow the official checklist.
2-1|Darth Vader|hologram, right hand raised
2-2|Yoda|hologram
2-3|Aayla Secura|hologram
2-4|Darth Maul|hologram
2-5|Emperor Palpatine|hologram
2-6|Kit Fisto|hologram
2-7|Qui-Gon Jinn|hologram
2-8|Jar Jar Binks
2-9|General Grievous
2-10|Probe Droid
2-11|Cad Bane|silver gun
2-11b|Cad Bane|black gun variant
2-12|AT-AT Pilot
2-13|ARF Trooper|white
2-14|Commander Neyo
2-15|Yoda|lightsaber
2-16|Luke Skywalker|white farmboy outfit
2-17|Han Solo|Bespin outfit
2-18|Shadow Guard
2-19|Sandtrooper Commander|white pauldron
2-20|R4-P17
2-21|TC-14
2-22|Coruscant Guard|may really be Clone Commander Fil
2-23|Clone Trooper Commander|yellow stripes
2-24|Clone Pilot Goji
2-25|Clone Trooper Denal
2-26|Shadowtrooper
2-27|Boba Fett|white concept figure
2-28|Shock Trooper
2-29|Clone Commander Fil|may really be Coruscant Guard
2-30|Count Dooku|blind pack exclusive
2-31|Clone Trooper|helmet off; blind pack exclusive
2-32|Mace Windu|blind pack exclusive
2-33|Tusken Raider|blind pack exclusive
2-34|Obi-Wan Kenobi|Episode III; blind pack exclusive
2-35|MagnaGuard|grey body, cream cloak; blind pack exclusive
2-36|Darth Vader|left hand waving; Imperial Shuttle 8-pack
2-37|Grand Moff Tarkin|Imperial Shuttle 8-pack
2-38|Luke Skywalker|X-Wing pilot; X-Wing 8-pack
2-39|Princess Leia|X-Wing 8-pack
2-40|Cad Bane|Denal disguise; Speeder Bike 12-pack
2-41|Clone Trooper|long rifle; Speeder Bike 12-pack
2-42|Clone Pilot|blue details; Republic Dropship 12-pack
2-43|Clone Pilot|blue details, second pose; Republic Dropship 12-pack
|BARC Speeder Bike|Speeder Bike 12-pack|vehicle
|Pirate Speeder Bike|Speeder Bike 12-pack|vehicle
|Imperial Shuttle|8-pack|vehicle
|Republic Attack Dropship|12-pack|vehicle
|X-Wing Fighter (small)|8-pack|vehicle
@fp3|Fighter Pods Series 3: Rampage|Fighter Pods|2012|Sources number 3-31, 3-32 and 3-34 to 3-39 in different orders. The figures are the same in both.
3-1|Luke Skywalker|Jedi, hologram
3-2|Mace Windu|hologram
3-3|Count Dooku|hologram
3-4|Cad Bane|hologram
3-5|Obi-Wan Kenobi|hologram
3-6|Jabba the Hutt|hologram
3-7|Darth Vader|hologram, left hand raised
3-8|Yoda|hologram, lightsaber
3-9|Clone Commander Cody|hologram
3-10|Anakin Skywalker|hologram
3-11|Princess Leia|hologram
3-12|Grand Moff Tarkin|hologram
3-13|Captain Rex|hologram
3-14|Ahsoka Tano
3-15|Biggs Darklighter
3-16|Aurra Sing
3-17|Han Solo|skiff escape
3-18|General Veers
3-19|Princess Leia|Boushh disguise
3-20|Darth Maul|cybernetic legs
3-21|Savage Opress
3-22|K-3PO
3-23|MagnaGuard|cream robot, cream cloak
3-24|Kamino ARF Trooper
3-25|R3-S6
3-26|R7-D4
3-27|Clone Commander Gree
3-28|Clone Trooper Sergeant|bright green
3-29|Super Battle Droid|blind pack exclusive
3-30|Luke Skywalker|Endor; blind pack exclusive
3-31|Scout Trooper|blind pack exclusive
3-32|Wicket W. Warrick|blind pack exclusive
3-33|Jawa|blind pack exclusive
3-34|Darth Maul|Naboo Starfighter 8-pack
3-35|Anakin Skywalker|Naboo Starfighter 8-pack
3-36|TIE Pilot|X-Wing vs. TIE Fighter pack
3-37|Luke Skywalker|X-Wing vs. TIE Fighter pack
3-38|TIE Pilot|second pose; X-Wing vs. TIE Fighter pack
3-39|Wedge Antilles|X-Wing vs. TIE Fighter pack
|Naboo Starfighter|8-pack|vehicle
|TIE Fighter|X-Wing vs. TIE Fighter pack|vehicle
|X-Wing Fighter (large)|X-Wing vs. TIE Fighter pack|vehicle
@fp4|Fighter Pods Series 4: Rampage|Fighter Pods|2013|
|Obi-Wan Kenobi|hologram
|Stormtrooper|hologram
|Darth Vader|hologram
|Yoda|hologram
|Boba Fett|hologram
|Sandtrooper|hologram
|Chewbacca|hologram
|Captain Rex|hologram
|Clone Trooper|hologram
|Lando Calrissian|hologram
|Han Solo|Hoth
|Saesee Tiin
|Ki-Adi-Mundi
|Darth Maul|cybernetic legs
|Captain Typho
|Zam Wesell
|R5-D4
|Asajj Ventress
|Greedo
|ARC Trooper Captain
|Yoda
|R7-A7
|Galactic Marine Clone Trooper
|Carnor Jax
|Luke Skywalker
|Han Solo|in carbonite
|R-3PO
|Han Solo|Stormtrooper disguise
|Luke Skywalker|Stormtrooper disguise
|R6-H5
|Jango Fett|blind bag exclusive
|Plo Koon|blind bag exclusive
|Clone Flametrooper|blind bag exclusive
|Republic Commando|blind bag exclusive
|Clone Gunner|Battle on Geonosis pack
|Yoda|Battle on Geonosis pack
|Anakin Skywalker|Geonosis Arena Battle pack
|Padmé Amidala|Geonosis Arena Battle pack
|Obi-Wan Kenobi|Slave I pack
|Jango Fett|Slave I pack
|Obi-Wan Kenobi|Geonosian Starfighter pack
|Geonosian|Geonosian Starfighter pack
|Destroyer Droid|Hailfire Droid launcher
|Super Battle Droid|Hailfire Droid launcher
|Mace Windu|Republic Gunship launcher
|Kit Fisto|Republic Gunship launcher
|Slave I|Class III 8-pack|vehicle
|Geonosian Starfighter|Class III 8-pack|vehicle
|Hailfire Droid|rapid-fire launcher|vehicle
|Republic Gunship|rapid-fire launcher|vehicle
@tins|Fighter Pods Target Tins|Fighter Pods|2012-2013|Incomplete: each tin holds 18 figures, but I could only confirm the ones listed here. Use Add item for the rest.
|Ziro the Hutt|Darth Maul tin
|Darth Maul|metallic; Darth Maul tin
|Yoda|Yoda tin
|Darth Sidious|Yoda tin
@pods|Pods and Launchers|Fighter Pods|2012-2013|Grouped by the packs they came in. Individual pod colours are not fully documented, so add yours with Add item.
|Clear Fighter Pod|blind packs, 4-packs and larger|pod
|Coloured vehicle Pod: Millennium Falcon|Series 1 8-pack|pod
|Coloured vehicle Pod: Sith Infiltrator|Series 1 8-pack|pod
|Coloured Pods: Jedi Starfighter|Series 1 12-pack|pod
|Coloured Pods: Millennium Falcon|Series 1 12-pack|pod
|Coloured Pods: Hoth|Series 1 16-pack|pod
|Darth Maul tin Pods|black and red|pod
|Yoda tin Pods|set of 4|pod
|Spinfire Launcher|Series 3 and 4|pod
|Turbo Launcher|Series 4 Class III|pod
@fpp|Fighter Pods Sealed Products|Fighter Pods|2012-2013|
|Mystery Bag, Series 1|2 figures, 1 Pod|product
|Mystery Bag, Series 2|2 figures, 1 Pod|product
|Mystery Bag, Series 3|2 figures|product
|Mystery Bag, Series 4|2 figures, 1 Pod|product
|Figure 4-Pack, Series 1|4 figures, 2 Pods|product
|Figure 4-Pack, Series 2||product
|Figure 4-Pack, Series 3||product
|Class I 4-Pack, Series 4|4 figures, 1 Pod, Spinfire launcher|product
|Millennium Falcon 8-Pack|Series 1|product
|Sith Infiltrator 8-Pack|Series 1|product
|Jedi Starfighter 12-Pack|Series 1|product
|Millennium Falcon 12-Pack|Series 1|product
|AT-AT and Snowspeeder Hoth 16-Pack|Series 1|product
|Super Battle Set 30-Pack|Series 1, Costco; 2 Snowspeeders|product
|AMC Theatres giveaway|Series 1, random figure|product
|Imperial Shuttle 8-Pack|Series 2|product
|X-Wing Fighter 8-Pack|Series 2|product
|BARC and Pirate Speeder Bike 12-Pack|Series 2|product
|Republic Attack Dropship 12-Pack|Series 2|product
|Naboo Starfighter 8-Pack|Series 3|product
|X-Wing vs. TIE Fighter 16-Pack|Series 3|product
|Battle on Geonosis Class II 7-Pack|Series 4|product
|Geonosis Arena Battle Class II 7-Pack|Series 4|product
|Slave I Class III 8-Pack|Series 4|product
|Geonosian Starfighter Class III 8-Pack|Series 4|product
|Hailfire Droid Launcher|Series 4|product
|Republic Gunship Launcher|Series 4|product
|Special Edition Darth Maul Tin|Target, 2012; 18 figures|product
|Special Edition Yoda Tin|Target, 2013; 18 figures|product
@mf1|Micro Force Series 1|Micro Force|2018|
|Ahsoka Tano
|Boba Fett
|C-3PO
|Chewbacca
|Darth Vader
|Han Solo
|Luke Skywalker
|Princess Leia
|R2-D2
|Stormtrooper
|Wicket
|Yoda
@mf2|Micro Force Series 2|Micro Force|2018|
|BB-8
|Captain Phasma
|Darth Maul
|Death Trooper
|Finn
|Jyn Erso
|Kylo Ren
|Obi-Wan Kenobi
|Rey
|The Emperor
|TIE Fighter Pilot
|Yoda
@mf3|Micro Force Series 3|Micro Force|2018|
|Baze Malbus
|BB-9E
|Chirrut Îmwe
|Clone Commander Cody
|General Leia Organa
|Jawa
|Kit Fisto
|Luke Skywalker|Jedi exile
|Poe Dameron
|Resistance Tech Rose
|Sandtrooper
|Supreme Leader Snoke|hologram
@mf4|Micro Force Series 4|Micro Force|2018|
|Captain Cassian Andor
|Chewbacca|Vandor-1
|Clone Trooper
|Darth Vader
|Han Solo
|K-2SO
|Lando Calrissian
|Luke Skywalker
|Mace Windu
|Moloch
|Qi'ra|Vandor-1
|Stormtrooper|Mimban
@mf5|Micro Force Series 5|Micro Force|2018|
|BB-8
|Captain Phasma
|Captain Rex
|Elite Praetorian Guard
|Enfys Nest
|Han Solo
|Kylo Ren
|MagnaGuard
|Maz Kanata
|R2-D2
|Shoretrooper
|Super Battle Droid
@mfv|Micro Force Vehicles|Micro Force|2018|
|AT-AT||vehicle
|AT-AT Commander|with AT-AT
|Rey's Speeder|Jakku|vehicle
|Rey|Jakku; with Rey's Speeder
|Snowspeeder||vehicle
|Luke Skywalker|with Snowspeeder
|Millennium Falcon|vs. TIE Fighter set|vehicle
|TIE Fighter|vs. Millennium Falcon set|vehicle
|Han Solo|Falcon vs. TIE Fighter set
|TIE Fighter Pilot|Falcon vs. TIE Fighter set
|TIE Silencer|vs. X-Wing set|vehicle
|X-Wing Fighter|vs. TIE Silencer set|vehicle
|Kylo Ren|TIE Silencer vs. X-Wing set
|Poe Dameron|TIE Silencer vs. X-Wing set
@wow1|Micro Force WOW! Series 1|Micro Force|2018|
|BB-8|blue hologram
|Boba Fett|blue hologram
|Bucket (R1-J5)
|Captain Phasma
|Darth Maul|red hologram
|Darth Vader
|K-2SO
|Kragan Gorr
|Kylo Ren
|Luke Skywalker
|Luke Skywalker|Jedi exile
|MagnaGuard
|Princess Leia|blue hologram
|Rey|Jedi training
|Stormtrooper
|Yoda|green hologram
@ac18|Micro Force Advent Calendar 2018|Micro Force|2018|
|Yoda|green hologram
|Maz Kanata|blue hologram
|Obi-Wan Kenobi|blue hologram
|R2-D2|blue hologram
|Luke Skywalker|green hologram
|Emperor Palpatine|red hologram
|Chewbacca|Vandor-1, Santa hat
|Porg|Santa hat
|Sandtrooper|Santa hat
|Darth Vader|snowy boots
|C-3PO|Santa hat
|Finn|FN-2187
|Boba Fett|prototype armour
|Clone Commander Cody
|Sabine Wren
|R2-A6
|Lando Calrissian
|Princess Leia Organa
|Wicket W. Warrick
|Rey
|Han Solo|Hoth
|BB-8
|Supreme Leader Snoke
|Kylo Ren
@ac25|Micro Force Advent Calendar 2025|Micro Force|2025|
|BB-8
|Boba Fett
|C-3PO
|Chewbacca
|Darth Vader
|Finn
|Princess Leia
|Grogu
|Han Solo|Hoth, hologram
|Kylo Ren
|Obi-Wan Kenobi
|R2-D2
|Rey
|Sandtrooper
|Snowtrooper
|The Mandalorian
|Wedge Antilles
|Yoda
|Wampa|creature
|AT-AT||vehicle
|Snowspeeder||vehicle
|Millennium Falcon||vehicle
|Mandalorian N-1 Fighter||vehicle
|1.4 FD P-Tower Defense Cannon||vehicle
@mfp|Micro Force Sealed Products|Micro Force|2018-2026|Figure lists for WOW! Series 2 and the 2019 and 2026 calendars could not be confirmed, so only the products are listed. Use Add item for their figures.
|Blind Bag, Series 1|2 figures|product
|Blind Bag, Series 2|2 figures|product
|Blind Bag, Series 3|2 figures|product
|Blind Bag, Series 4|2 figures|product
|Blind Bag, Series 5|2 figures|product
|AT-AT with AT-AT Commander||product
|Rey's Speeder with Rey||product
|Snowspeeder with Luke Skywalker||product
|Millennium Falcon vs. TIE Fighter||product
|TIE Silencer vs. X-Wing Fighter||product
|WOW! Series 1 lightsaber|4 figures, sticker sheet|product
|WOW! Series 2 lightsaber|4 figures, sticker sheet|product
|Advent Calendar 2018|24 figures, 7 stickers|product
|Advent Calendar 2019|24 figures, 7 stickers|product
|Advent Calendar 2025|18 figures, 6 vehicles and creatures|product
|Advent Calendar 2026||product
`;
const SETS = []; const ITEMS = [];
for (const l of RAW.trim().split('\n')) {
  if (l[0] === '@') { const [id,title,line,year,note] = l.slice(1).split('|'); SETS.push({id,title,line,year,note}); continue; }
  const s = SETS[SETS.length-1], [num,name,detail,type] = l.split('|');
  const base = s.id+':'+(num || (name+' '+(detail||'')).trim().toLowerCase().replace(/[^a-z0-9]+/g,'-'));
  ITEMS.push({id:base,set:s.id,num:num||'',name,detail:detail||'',type:type||'figure'});
}

// Series 4 is listed in official number order (4-1 to 4-46)
ITEMS.filter(i=>i.set==='fp4'&&i.type==='figure').forEach((i,n)=>i.num='4-'+(n+1));
