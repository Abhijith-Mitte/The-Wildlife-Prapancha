const speciesDataSet = [{
        id: "ANI01",
        category: "Animals",
        name: "Elephant",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/048/016/087/small/a-group-of-elephants-walking-down-a-road-free-photo.jpeg",
        lifeSpan: "60–70 years in the wild",
        origin: "Sub-Saharan Africa",
        description: "The African bush elephant is the largest living terrestrial animal on Earth.\nIt is recognized by its massive ears, curved tusks and powerful trunk.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/African_bush_elephant"
    },
    {
        id: "ANI02",
        category: "Animals",
        name: "Lion",
        imageUrl: "https://t4.ftcdn.net/jpg/16/91/22/77/360_F_1691227799_ePdNLmGpH33PUJN6V8Rrv53WsWR043QK.jpg",
        lifeSpan: "10–14 years in the wild",
        origin: "Sub-Saharan Africa and India",
        description: "The lion is a powerful big cat known for its muscular body and the male's impressive mane.\nLions live in social groups called prides and mainly inhabit grasslands and savannas.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Lion"
    },
    {
        id: "ANI03",
        category: "Animals",
        name: "Tiger",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBe_Og3aQJ4Q9KSvFE10cPbWse_GlEDN6-oq9T2tqWYA&s=10",
        lifeSpan: "10–15 years in the wild",
        origin: "Asia",
        description: "The tiger is the largest living cat species, recognized by its orange coat and distinctive black stripes.\nIt is a solitary hunter that mainly lives in forests, grasslands and wetlands.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Tiger"
    },
    {
        id: "ANI04",
        category: "Animals",
        name: "Leopard",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0G0y5b00uT-yujvqt_9wzcquBP6iclQm1aqD8UWPGEA&s=10",
        lifeSpan: "12–17 years in the wild",
        origin: "Africa and Asia",
        description: "The leopard is a strong and agile big cat covered with beautiful dark rosette-shaped spots.\nIt is an excellent climber and often carries its prey into trees for protection.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Leopard"
    },
    {
        id: "ANI05",
        category: "Animals",
        name: "Cheetah",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/027/731/901/small_2x/cheetah-africa-majestic-hunter-walking-in-the-wilderness-staring-alertly-generated-by-ai-free-photo.jpg",
        lifeSpan: "10–12 years in the wild",
        origin: "Africa and parts of Iran",
        description: "The cheetah is the fastest land animal, famous for its slender body and black tear-shaped facial markings.\nIt uses incredible speed and agility to catch prey across open grasslands.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Cheetah"
    },
    {
        id: "ANI06",
        category: "Animals",
        name: "Giraffe",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdo94e0MeeCWmz-lucwaftPLbZ2-1uK1wB28iYYLk1lw&s=10",
        lifeSpan: "20–25 years in the wild",
        origin: "Sub-Saharan Africa",
        description: "The giraffe is the tallest living land animal, recognized by its extremely long neck and spotted coat.\nIt feeds mainly on leaves from tall trees and lives in African savannas and woodlands.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Giraffe"
    },
    {
        id: "ANI07",
        category: "Animals",
        name: "Zebra",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8k5v-LDXdYi1iLDHTao5omhMniQ0FjufMONomlfXZ_A&s=10",
        lifeSpan: "20–30 years in the wild",
        origin: "Eastern and Southern Africa",
        description: "The zebra is a wild African animal famous for its unique black-and-white striped body.\nIt lives in herds and feeds mainly on grasses across open plains and grasslands.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Zebra"
    },
    {
        id: "ANI08",
        category: "Animals",
        name: "Horse",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVCWETdqwO-n3_l2YNd9KZnlKZsJHt3AYM9bITYtvSHw&s=10",
        lifeSpan: "25–30 years",
        origin: "Eurasian Steppes",
        description: "The horse is a strong, fast and intelligent domesticated mammal belonging to the equine family.\nIt has played an important role in transportation, agriculture, sports and human history.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Horse"
    },
    {
        id: "ANI09",
        category: "Animals",
        name: "Cow",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRbRMCwxAe2vqD1xP2XUT9fVW36lP1XSwHceJFRxtJjQ&s=10",
        lifeSpan: "15–20 years",
        origin: "South Asia and Southwest Asia",
        description: "The cow is a domesticated herbivorous mammal widely raised for milk, meat and agricultural purposes.\nIt has a four-chambered stomach that helps it digest grass and other plant materials.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Cattle"
    },
    {
        id: "ANI10",
        category: "Animals",
        name: "Buffalo",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN4cQOToLT_PPF5eh5KQrQYUXh9rzvjNuOxcQuudloLA&s=10",
        lifeSpan: "18–25 years",
        origin: "South Asia",
        description: "The water buffalo is a large domesticated mammal known for its powerful body and curved horns.\nIt is commonly raised for milk, meat and farming, especially in Asian countries.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Water_buffalo"
    },
    {
        id: "ANI11",
        category: "Animals",
        name: "Goat",
        imageUrl: "https://extension.psu.edu/media/catalog/product/9/8/986db282bdb9f2c2a1efb62e4c0ea803_1.jpeg?quality=80&bg-color=248,248,248&fit=bounds&height=427&width=640&canvas=640:427",
        lifeSpan: "15–18 years",
        origin: "Western Asia",
        description: "The goat is a hardy domesticated mammal known for its curved horns, climbing ability and adaptability.\nIt is raised worldwide for milk, meat, fibre and other agricultural products.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Goat"
    },
    {
        id: "ANI12",
        category: "Animals",
        name: "Sheep",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/013/002/804/small/group-of-white-sheep-eating-or-walking-or-running-at-the-lawn-in-the-evening-in-the-mountain-meadow-the-sun-shines-on-every-grass-evening-atmosphere-animal-nature-mamals-concept-photo.jpg",
        lifeSpan: "10–12 years",
        origin: "Western Asia",
        description: "The sheep is a domesticated grazing mammal commonly recognized by its thick woolly coat.\nIt is mainly raised for wool, meat and milk and usually lives in groups called flocks.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Sheep"
    },
    {
        id: "ANI13",
        category: "Animals",
        name: "Pig",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb7nKA9usaqkFsBZPko8i0BpyXv20wGADYZADUW9bG4A&s=10",
        lifeSpan: "10–15 years",
        origin: "Eurasia",
        description: "The pig is an intelligent and social domesticated mammal with a strong sense of smell.\nIt is commonly raised for meat and is known for its adaptable diet and behaviour.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Pig"
    },
    {
        id: "ANI14",
        category: "Animals",
        name: "Dog",
        imageUrl: "https://images.unsplash.com/photo-1555983312-96595d3737eb?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        lifeSpan: "10–13 years",
        origin: "Domesticated from ancient wolf populations",
        description: "The dog is a domesticated descendant of wolves and one of the most popular companion animals.\nDogs are known for their loyalty, intelligence and ability to assist humans in many activities.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Dog"
    },
    {
        id: "ANI15",
        category: "Animals",
        name: "Cat",
        imageUrl: "https://media.istockphoto.com/id/633114008/photo/white-persian-cats.jpg?s=612x612&w=0&k=20&c=CwjTbqPF7_4aO9TUhX3XpaPJ7ozxVpY4-tKpKliK-rg=",
        lifeSpan: "12–18 years",
        origin: "Near East and surrounding regions",
        description: "The domestic cat is a small carnivorous mammal known for its sharp senses and hunting instincts.\nCats are independent yet affectionate companions and are commonly kept in households worldwide.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Cat"
    },
    {
        id: "ANI16",
        category: "Animals",
        name: "Wolf",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlJd1x1zYpvS9oOi8WiTEH8g4xZQodCgL8Vxw6l4cO0w&s=10",
        lifeSpan: "6–8 years in the wild",
        origin: "North America, Europe and Asia",
        description: "The wolf is a wild canine known for its intelligence, strong social bonds and pack behaviour.\nIt is a skilled predator that communicates through howling, body language and scent marking.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Wolf"
    },
    {
        id: "ANI17",
        category: "Animals",
        name: "Fox",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe97UusfOjurnyvaWSoeq2MzXLFyxLb1m4cEbb-1xWoA&s=10",
        lifeSpan: "2–5 years in the wild",
        origin: "Northern Hemisphere",
        description: "The red fox is a small and adaptable wild canine recognized by its reddish fur and bushy tail.\nIt is an intelligent hunter that feeds on rodents, birds, insects and fruits.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Red_fox"
    },
    {
        id: "ANI18",
        category: "Animals",
        name: "Bear",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIbYUVDZs8Ei9AJWJGMA4rpp4D2vk1mast7PZBEYOrNg&s=10",
        lifeSpan: "20–30 years in the wild",
        origin: "North America, Europe and Asia",
        description: "Bears are large mammals with powerful bodies, thick fur and an excellent sense of smell.\nDepending on the species, they eat plants, insects, fish and other animals.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Bear"
    },
    {
        id: "ANI19",
        category: "Animals",
        name: "Monkey",
        imageUrl: "https://img.magnific.com/premium-photo/cute-wild-monkey-nature-monkey-mountain-da-nang-vietnam_118086-25189.jpg?semt=ais_hybrid&w=740&q=80",
        lifeSpan: "10–40 years depending on species",
        origin: "Africa, Asia and Central and South America",
        description: "Monkeys are intelligent primates known for their social behaviour, expressive faces and climbing abilities.\nThey mainly feed on fruits, seeds, leaves, insects and other available food.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Monkey"
    },
    {
        id: "ANI20",
        category: "Animals",
        name: "Gorilla",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvEzVh8twosoFwtYw3h3Iyc9JtZWTIvG9cjaJrPN2i6w&s=10",
        lifeSpan: "35–40 years in the wild",
        origin: "Central Africa",
        description: "The gorilla is the largest living primate, known for its muscular body and gentle social behaviour.\nIt lives in family groups and mainly feeds on leaves, stems, fruits and other vegetation.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Gorilla"
    },
    {
        id: "ANI21",
        category: "Animals",
        name: "Chimpanzee",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKQPCqB6Tj-cjysf7q4ZHZw9ph1K7DVYrGw4p6GG96_Q&s=10",
        lifeSpan: "30–40 years in the wild",
        origin: "Tropical Africa",
        description: "The chimpanzee is a highly intelligent great ape known for using tools and solving complex problems.\nIt lives in social communities and communicates through sounds, gestures and facial expressions.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Chimpanzee"
    },
    {
        id: "ANI22",
        category: "Animals",
        name: "Kangaroo",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjC9BwJw9gBQQJtjD6hVyhRvh9KpwwgBb6avHzmxV-7Q&s=10",
        lifeSpan: "8–12 years in the wild",
        origin: "Australia",
        description: "The kangaroo is a famous Australian marsupial with powerful hind legs and a strong tail.\nFemales carry their developing young in a pouch and kangaroos travel by powerful hopping movements.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Kangaroo"
    },
    {
        id: "ANI23",
        category: "Animals",
        name: "Deer",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtg0L-s86PUVoTWKSBEWe6Kan_s5m6aoeoaHtjWikVUA&s=10",
        lifeSpan: "10–20 years depending on species",
        origin: "Worldwide except Antarctica and Australia",
        description: "Deer are graceful hoofed mammals known for their slender legs and, in most males, branching antlers.\nThey are herbivores that feed on grass, leaves, fruits and other vegetation.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Deer"
    },
    {
        id: "ANI24",
        category: "Animals",
        name: "Rhinoceros",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuKeKa07BcDNqtpRt19Fmu53AvrDqAPHvINziN24a0ag&s=10",
        lifeSpan: "35–50 years",
        origin: "Africa and South Asia",
        description: "The rhinoceros is a massive herbivorous mammal recognized by its thick skin and one or two horns.\nIt lives in grasslands and forests and plays an important role in maintaining natural ecosystems.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Rhinoceros"
    },
    {
        id: "BIR01",
        category: "Birds",
        name: "Sparrow",
        imageUrl: "https://t4.ftcdn.net/jpg/02/19/46/39/360_F_219463991_7Rk7OZtcTxoTWrPqfUqir7wvcxpw7pT5.jpg",
        lifeSpan: "3–5 years in the wild",
        origin: "Worldwide",
        description: "The sparrow is a small, social bird commonly found near homes, gardens and agricultural areas.\nIt feeds mainly on seeds, grains and small insects.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Old_World_sparrow"
    },
    {
        id: "BIR02",
        category: "Birds",
        name: "Pigeon",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTseQkhRQ_2qL5IShN0ty_qbm0rR_4QBtqNo41IycN9Eg&s=10",
        lifeSpan: "3–6 years in the wild",
        origin: "Europe, North Africa and Western Asia",
        description: "The pigeon is a medium-sized bird recognized by its compact body, short neck and strong flying ability.\nIt is commonly found in cities and feeds on seeds, grains and fruits.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Feral_pigeon"
    },
    {
        id: "BIR03",
        category: "Birds",
        name: "Crow",
        imageUrl: "https://images.pexels.com/photos/14619207/pexels-photo-14619207.jpeg",
        lifeSpan: "7–14 years in the wild",
        origin: "Worldwide except Antarctica",
        description: "The crow is an intelligent black-feathered bird known for its problem-solving abilities and adaptability.\nIt eats fruits, insects, seeds and a wide variety of other foods.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Crow"
    },
    {
        id: "BIR04",
        category: "Birds",
        name: "Peacock",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2jyzLm3K7_C4gfj1-Sv-mo3ZsDxJZpK01NF_pj8JPbfij9PLRiJZPMlg&s=10",
        lifeSpan: "10–25 years",
        origin: "South Asia",
        description: "The peacock is famous for its colourful plumage and magnificent fan-shaped tail feathers.\nThe male displays its beautiful feathers during courtship to attract females.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Indian_peafowl"
    },
    {
        id: "BIR05",
        category: "Birds",
        name: "Parrot",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8_1M4Y7jx5_GJ5bIZt-SDdIdKCaeRA0tE048PvNyVQw&s=10",
        lifeSpan: "15–80 years depending on species",
        origin: "Tropical and subtropical regions",
        description: "Parrots are colourful birds known for their curved beaks, strong feet and remarkable intelligence.\nMany species can imitate human speech and live in forests and tropical environments.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Parrot"
    },
    {
        id: "BIR06",
        category: "Birds",
        name: "Eagle",
        imageUrl: "https://cdn.britannica.com/37/151937-050-FE5C6DC7/Bald-eagles-Homer-Alaska.jpg",
        lifeSpan: "20–30 years depending on species",
        origin: "Worldwide except Antarctica",
        description: "The eagle is a powerful bird of prey recognized by its sharp eyesight, hooked beak and strong talons.\nIt hunts fish, small mammals and other animals using its excellent flying abilities.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Eagle"
    },
    {
        id: "BIR07",
        category: "Birds",
        name: "Owl",
        imageUrl: "https://cdn.download.ams.birds.cornell.edu/api/v2/asset/543731281/1200",
        lifeSpan: "5–20 years depending on species",
        origin: "Worldwide except Antarctica",
        description: "The owl is a bird of prey known for its large forward-facing eyes and excellent night vision.\nIt hunts mainly at night and feeds on rodents, insects and other small animals.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Owl"
    },
    {
        id: "BIR08",
        category: "Birds",
        name: "Duck",
        imageUrl: "https://cdn.pixabay.com/photo/2022/11/18/18/57/duck-7600763_1280.jpg",
        lifeSpan: "5–10 years in the wild",
        origin: "Worldwide",
        description: "The duck is a waterbird with a broad bill, webbed feet and waterproof feathers.\nIt lives around lakes, rivers and wetlands and feeds on aquatic plants, insects and small animals.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Duck"
    },
    {
        id: "BIR09",
        category: "Birds",
        name: "Kingfisher",
        imageUrl: "https://media.istockphoto.com/id/471846571/photo/kingfisher-alcedo-atthis.jpg?s=612x612&w=0&k=20&c=hALzIDcQjPiiumLHgJfYdqe9uiUieqB6yqmM7QDcZgE=",
        lifeSpan: "6–15 years depending on species",
        origin: "Worldwide except Antarctica",
        description: "The kingfisher is a colourful bird recognized by its large pointed bill and excellent fishing ability.\nIt usually catches fish by diving into water from a nearby branch or other elevated position.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Kingfisher"
    },
    {
        id: "BIR10",
        category: "Birds",
        name: "Woodpecker",
        imageUrl: "https://base-prod.rspb-prod.magnolia-platform.com/.imaging/focalpoint/_WIDTH_x_HEIGHT_/dam/jcr:1c54874a-df19-4a92-99d3-f219268e45b8/731053603-Species-Great-Spotted-Woodpecker-ADULT-MALE-On-mossy-log.jpg",
        lifeSpan: "5–12 years depending on species",
        origin: "Worldwide except Australia, Madagascar and polar regions",
        description: "The woodpecker is a forest bird known for its strong beak and ability to peck tree trunks.\nIt searches for insects and larvae beneath tree bark and often nests inside tree cavities.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Woodpecker"
    },
    {
        id: "BIR11",
        category: "Birds",
        name: "Cuckoo",
        imageUrl: "https://cdn.download.ams.birds.cornell.edu/api/v2/asset/45125031/1200",
        lifeSpan: "4–6 years depending on species",
        origin: "Worldwide except Antarctica",
        description: "The cuckoo is a slender bird famous for its distinctive calls and unusual breeding behaviour.\nSome species lay their eggs in the nests of other birds, leaving them to raise their young.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Cuckoo"
    },
    {
        id: "BIR12",
        category: "Birds",
        name: "Myna",
        imageUrl: "https://i.pinimg.com/736x/27/06/33/270633ed6156fcc726cd432e711a13e6.jpg",
        lifeSpan: "4–12 years depending on species",
        origin: "South Asia",
        description: "The common myna is a brown bird with a yellow beak, yellow eye patches and dark head.\nIt is highly adaptable and feeds on insects, fruits, seeds and food scraps.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Common_myna"
    },
    {
        id: "BIR13",
        category: "Birds",
        name: "Dove",
        imageUrl: "https://t3.ftcdn.net/jpg/03/50/57/48/360_F_350574886_pM3u6f4fZw8ykXMGkUwZmBOCIoXdL570.jpg",
        lifeSpan: "5–15 years depending on species",
        origin: "Worldwide except Antarctica",
        description: "The dove is a gentle-looking bird with a small head, rounded body and soft cooing call.\nIt mainly feeds on seeds and grains and is often associated with peace and harmony.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Dove"
    },
    {
        id: "BIR14",
        category: "Birds",
        name: "Swan",
        imageUrl: "https://img.magnific.com/free-photo/closeup-shot-swans-water-making-heart-shape-with-their-wings-raised_181624-24576.jpg?semt=ais_hybrid&w=740&q=80",
        lifeSpan: "20–30 years in the wild",
        origin: "Europe, Asia, North America and Australia",
        description: "The swan is a large waterbird recognized by its long curved neck and elegant appearance.\nIt lives in lakes and wetlands and feeds mainly on aquatic plants and vegetation.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Swan"
    },
    {
        id: "BIR15",
        category: "Birds",
        name: "Flamingo",
        imageUrl: "https://cdn.britannica.com/88/588-050-07CF1220/lesser-flamingo-phoeniconaias-minor-namibia.jpg",
        lifeSpan: "20–30 years in the wild",
        origin: "Africa, Asia, Europe and the Americas",
        description: "The flamingo is a tall wading bird famous for its long legs, curved bill and pink feathers.\nIts colour comes from pigments in the algae and small crustaceans that it eats.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Flamingo"
    },
    {
        id: "BIR16",
        category: "Birds",
        name: "Hornbill",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/075/232/278/small/great-hornbill-perching-on-branch-during-tropical-rain-photo.jpg",
        lifeSpan: "25–50 years depending on species",
        origin: "Africa and Asia",
        description: "The hornbill is a distinctive tropical bird recognized by its large curved bill and prominent casque.\nIt mainly feeds on fruits and insects and often nests inside tree cavities.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Hornbill"
    },
    {
        id: "BIR17",
        category: "Birds",
        name: "Hawk",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/066/422/685/small/majestic-bird-of-prey-perched-on-rocky-surface-with-keen-eyes-observing-its-surroundings-in-natural-habitat-photo.jpeg",
        lifeSpan: "10–20 years depending on species",
        origin: "Worldwide except Antarctica",
        description: "The hawk is a medium-sized bird of prey with sharp talons, hooked beak and excellent eyesight.\nIt hunts small mammals, reptiles and other birds using its speed and flying skills.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Hawk"
    },
    {
        id: "BIR18",
        category: "Birds",
        name: "Crane",
        imageUrl: "https://images.birdfact.com/pair-of-common-crane-spring-mating-dance.jpg",
        lifeSpan: "20–30 years in the wild",
        origin: "Worldwide except South America and Antarctica",
        description: "The crane is a tall, long-legged bird commonly found in wetlands and grasslands.\nIt feeds on plants, insects, fish and small animals and is known for its graceful courtship dances.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Crane_(bird)"
    },
    {
        id: "BIR19",
        category: "Birds",
        name: "Stork",
        imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/P-Stork-Sandeep.jpg/1280px-P-Stork-Sandeep.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
        lifeSpan: "20–30 years depending on species",
        origin: "Africa, Europe and Asia",
        description: "The stork is a large wading bird with long legs, a long neck and a strong pointed bill.\nIt feeds on fish, frogs, insects and small animals, often living near wetlands.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Stork"
    },
    {
        id: "BIR20",
        category: "Birds",
        name: "Ostrich",
        imageUrl: "https://t4.ftcdn.net/jpg/03/29/39/45/360_F_329394571_tn5AuL3UDwEi7pF03rzzhQ34tnaFFRFz.jpg",
        lifeSpan: "30–40 years",
        origin: "Africa",
        description: "The ostrich is the world's largest living bird and is famous for its long legs and powerful running speed.\nIt cannot fly but can run quickly across open grasslands and savannas.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Common_ostrich"
    },
    {
        id: "BIR21",
        category: "Birds",
        name: "Penguin",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo7vWwHxntaRg6BbL3i1mrIiSNejn84-GR15nzMgBRXGoVl98aHqszf68&s=10",
        lifeSpan: "15–20 years depending on species",
        origin: "Southern Hemisphere",
        description: "The penguin is a flightless seabird with a streamlined body and flipper-like wings adapted for swimming.\nIt feeds mainly on fish, krill and squid and spends much of its life in the ocean.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Penguin"
    },
    {
        id: "BIR22",
        category: "Birds",
        name: "Hummingbird",
        imageUrl: "https://media.istockphoto.com/id/2219606602/photo/hummingbird-nectaring-on-lavender.jpg?s=612x612&w=0&k=20&c=-KYyyXbWhOk5611vPGqE62M49dhvuHNApzS_b4s1l6k=",
        lifeSpan: "3–5 years in the wild",
        origin: "The Americas",
        description: "The hummingbird is a tiny bird famous for its ability to hover and fly rapidly in different directions.\nIt feeds mainly on flower nectar and uses its long slender bill to reach deep inside flowers.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Hummingbird"
    },
    {
        id: "BIR23",
        category: "Birds",
        name: "Tailorbird",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkHfdaZCs72peZiXrlvYwht6z6qJKMki3E7EIGV1Ld5Q&s=10",
        lifeSpan: "3–5 years in the wild",
        origin: "South and Southeast Asia",
        description: "The tailorbird is a small songbird famous for stitching leaves together to build its nest.\nIt uses plant fibres and spider silk to create a safe nesting space among green leaves.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Common_tailorbird"
    },
    {
        id: "BIR24",
        category: "Birds",
        name: "Falcon",
        imageUrl: "https://cdn.download.ams.birds.cornell.edu/api/v2/asset/303618951/900",
        lifeSpan: "10–20 years depending on species",
        origin: "Worldwide except Antarctica",
        description: "The falcon is a fast-flying bird of prey with pointed wings, a hooked beak and sharp eyesight.\nIt catches birds and other small animals using powerful dives and impressive aerial speed.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Falcon"
    },
    {
        id: "AQUA001",
        category: "Aquatic Species",
        name: "Dolphin",
        imageUrl: "https://cdn.pixabay.com/photo/2015/11/03/07/31/dolphin-1019615_1280.jpg",
        lifeSpan: "20-50 years",
        origin: "Oceans worldwide",
        description: "Dolphins are intelligent marine mammals known for their playful behaviour and social communication. They use echolocation to navigate and find food underwater.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Dolphin"
    },
    {
        id: "AQUA002",
        category: "Aquatic Species",
        name: "Shark",
        imageUrl: "https://cdn.britannica.com/79/65379-050-ED75F4D4/Shortfin-mako-shark-seas.jpg",
        lifeSpan: "20-30 years",
        origin: "Oceans worldwide",
        description: "Sharks are marine fish with skeletons made mainly of cartilage. They are important ocean predators that help maintain marine ecosystem balance.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Shark"
    },
    {
        id: "AQUA003",
        category: "Aquatic Species",
        name: "Blue Whale",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnfT28eBdaovJjjVmM2iaCuLzKN13T2qHFY5qxpO_CkOfy11QuE20RakA&s=10",
        lifeSpan: "70-90 years",
        origin: "Oceans worldwide",
        description: "The blue whale is the largest animal known to have ever lived on Earth. It feeds mainly on tiny shrimp-like animals called krill.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Blue_whale"
    },
    {
        id: "AQUA004",
        category: "Aquatic Species",
        name: "Orca",
        imageUrl: "https://media.istockphoto.com/id/1227190928/photo/killer-whale-orcinus-orca-pair-leaping-canada.jpg?s=612x612&w=0&k=20&c=OaiNyQ--zzRPt-qdyKSAfbdugHr0rzsolsetddg9KqM=",
        lifeSpan: "30-90 years",
        origin: "Oceans worldwide",
        description: "Orcas, also known as killer whales, are powerful marine mammals belonging to the dolphin family. They live in social groups and hunt fish, seals and other marine animals.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Orca"
    },
    {
        id: "AQUA005",
        category: "Aquatic Species",
        name: "Sea Turtle",
        imageUrl: "https://images.pexels.com/photos/20443161/pexels-photo-20443161.jpeg?_gl=1*1d54eeb*_ga*MTg3NTUxODQyOS4xNzk2MjkyMTQw*_ga_8JE65Q40S6*czE3OTY0MTM0MTEkbzIkZzAkdDE3OTY0MTM0MTEkajYwJGwwJGgw",
        lifeSpan: "50-100 years",
        origin: "Tropical and subtropical oceans",
        description: "Sea turtles are marine reptiles with streamlined shells and powerful flippers. They travel long distances through oceans and return to beaches to lay eggs.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Sea_turtle"
    },
    {
        id: "AQUA006",
        category: "Aquatic Species",
        name: "Octopus",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTQu7-SteABfpNYpWYVlAkntmaE9C5syIrCZkaJoRn-A&s=10",
        lifeSpan: "1-5 years",
        origin: "Oceans worldwide",
        description: "Octopuses are intelligent marine animals with eight arms and soft bodies. They can change colour and texture to camouflage themselves from predators.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Octopus"
    },
    {
        id: "AQUA007",
        category: "Aquatic Species",
        name: "Squid",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/045/782/212/small/electric-blue-squid-swims-underwater-in-ocean-among-zooplankton-and-cnidaria-photo.jpg",
        lifeSpan: "1-2 years",
        origin: "Oceans worldwide",
        description: "Squids are soft-bodied marine animals with eight arms and two longer tentacles. They move through water using jet propulsion and can release ink to escape predators.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Squid"
    },
    {
        id: "AQUA008",
        category: "Aquatic Species",
        name: "Jellyfish",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_lmKfWQjVJH_w9uZmOVFR_FrBHl8VfuS_Djk645n9fQ&s=10",
        lifeSpan: "A few months to several years",
        origin: "Oceans worldwide",
        description: "Jellyfish are soft-bodied marine animals with umbrella-shaped bodies and trailing tentacles. They use specialised stinging cells to capture prey and protect themselves.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Jellyfish"
    },
    {
        id: "AQUA009",
        category: "Aquatic Species",
        name: "Starfish",
        imageUrl: "https://a-z-animals.com/media/2021/08/Slowest-Animals_-Starfish.jpg",
        lifeSpan: "5-35 years",
        origin: "Oceans worldwide",
        description: "Starfish, also called sea stars, are marine animals usually having five or more arms. They move using tiny tube feet and can regenerate lost arms.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Starfish"
    },
    {
        id: "AQUA010",
        category: "Aquatic Species",
        name: "Sea Urchin",
        imageUrl: "https://a-z-animals.com/media/2021/08/sea-urchin-1024x535.jpg",
        lifeSpan: "5-100 years",
        origin: "Oceans worldwide",
        description: "Sea urchins are round marine animals covered with protective movable spines. They mainly feed on algae and help control underwater plant growth.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Sea_urchin"
    },
    {
        id: "AQUA011",
        category: "Aquatic Species",
        name: "Seahorse",
        imageUrl: "https://a-z-animals.com/media/Seahorse-Hippocampus-up-close-768x512.jpg",
        lifeSpan: "1-5 years",
        origin: "Tropical and temperate coastal waters",
        description: "Seahorses are small marine fish recognised by their horse-shaped heads and curled tails. Males carry developing eggs in a special pouch until the young are born.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Seahorse"
    },
    {
        id: "AQUA012",
        category: "Aquatic Species",
        name: "Clownfish",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/073/255/312/small/vibrant-clownfish-swimming-through-delicate-coral-reefs-in-a-captivating-underwater-scene-free-photo.jpg",
        lifeSpan: "6-10 years",
        origin: "Indian and Pacific Oceans",
        description: "Clownfish are colourful marine fish commonly found living among sea anemones. They have a protective relationship with anemones that helps them avoid predators.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Amphiprioninae"
    },
    {
        id: "AQUA013",
        category: "Aquatic Species",
        name: "Angelfish",
        imageUrl: "https://t3.ftcdn.net/jpg/16/29/77/14/360_F_1629771440_KzkEWfb3Mj2QsKxX3u11MqqsgbOYmoye.jpg",
        lifeSpan: "5-15 years",
        origin: "Tropical oceans worldwide",
        description: "Marine angelfish are colourful fish commonly found around coral reefs. Their flattened bodies and bright patterns make them easily recognisable.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Marine_angelfish"
    },
    {
        id: "AQUA014",
        category: "Aquatic Species",
        name: "Pufferfish",
        imageUrl: "https://cdn.hswstatic.com/gif/gettyimages-2148073375.jpg",
        lifeSpan: "5-10 years",
        origin: "Tropical and subtropical waters",
        description: "Pufferfish are marine and freshwater fish known for their ability to inflate their bodies when threatened. Many species contain a powerful toxin called tetrodotoxin.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Tetraodontidae"
    },
    {
        id: "AQUA015",
        category: "Aquatic Species",
        name: "Tuna",
        imageUrl: "https://media.istockphoto.com/id/1334276621/photo/bluefin-tuna-thunnus-thynnus-saltwater-fish.jpg?s=612x612&w=0&k=20&c=FNDMZ2Ptv1obv2ubYB5p81jAPVp6lJIZYDmbUeYyXhc=",
        lifeSpan: "3-40 years",
        origin: "Tropical and temperate oceans",
        description: "Tuna are fast-swimming marine fish with streamlined bodies and powerful muscles. They travel long distances through oceans while hunting smaller fish and squid.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Tuna"
    },
    {
        id: "AQUA016",
        category: "Aquatic Species",
        name: "Salmon",
        imageUrl: "https://caviarman.com/cdn/shop/articles/salmon-captured-underwater_1248x.png?v=1783965847",
        lifeSpan: "2-7 years",
        origin: "North Atlantic and Pacific Oceans",
        description: "Salmon are fish known for migrating between freshwater rivers and the ocean. Many species return to their birthplace to reproduce.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Salmon"
    },
    {
        id: "AQUA017",
        category: "Aquatic Species",
        name: "Eel",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/072/120/177/small/a-large-fish-with-a-black-and-white-pattern-free-photo.jpg",
        lifeSpan: "5-30 years",
        origin: "Freshwater and marine environments worldwide",
        description: "Eels are elongated fish with long, snake-like bodies and slippery skin. Different species live in freshwater, saltwater and coastal environments.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Eel"
    },
    {
        id: "AQUA018",
        category: "Aquatic Species",
        name: "Stingray",
        imageUrl: "https://www.treehugger.com/thmb/Y7yJUrKdIPLSY1hm2tkGgnX2F7U=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():focal(1103x0:1105x2):format(webp)/GettyImages-1084272706-67e82d99d00447dd9cd0567739e51e18.jpg",
        lifeSpan: "15-25 years",
        origin: "Tropical and temperate oceans",
        description: "Stingrays are flattened cartilaginous fish with broad fins and long tails. Many species have a venomous spine used for defence.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Stingray"
    },
    {
        id: "AQUA019",
        category: "Aquatic Species",
        name: "Manta Ray",
        imageUrl: "https://a-z-animals.com/media/2021/12/manta-ray-e1652419687627-1024x535.jpg",
        lifeSpan: "40-50 years",
        origin: "Tropical and subtropical oceans",
        description: "Manta rays are large, gentle marine fish with wide, wing-like pectoral fins. They feed mainly on tiny plankton by filtering water through their gills.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Manta_ray"
    },
    {
        id: "AQUA020",
        category: "Aquatic Species",
        name: "Crab",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/065/637/330/small/close-up-view-of-a-vibrant-orange-crab-on-sandy-ground-free-photo.jpeg",
        lifeSpan: "3-8 years",
        origin: "Oceans, freshwater and coastal regions worldwide",
        description: "Crabs are crustaceans with hard protective shells and ten legs. They use their strong claws to capture food and defend themselves.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Crab"
    },
    {
        id: "AQUA021",
        category: "Aquatic Species",
        name: "Lobster",
        imageUrl: "https://images.stockcake.com/public/d/b/e/dbe652a2-4fcb-44b9-981e-cd45700a7980_large/colorful-lobster-underwater-stockcake.jpg",
        lifeSpan: "20-50 years",
        origin: "Marine environments worldwide",
        description: "Lobsters are marine crustaceans with long bodies, strong claws and hard shells. They usually live on the ocean floor and feed on small animals and other organic matter.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Lobster"
    },
    {
        id: "AQUA022",
        category: "Aquatic Species",
        name: "Shrimp",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/072/502/851/small_2x/vibrant-crystal-red-shrimp-macro-shot-exotic-aquarium-pet-on-natural-plant-background-photo.jpg",
        lifeSpan: "1-6 years",
        origin: "Oceans and freshwater environments worldwide",
        description: "Shrimp are small crustaceans with slender bodies and long antennae. They live in marine and freshwater habitats and feed on tiny organisms and organic matter.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Shrimp"
    },
    {
        id: "AQUA023",
        category: "Aquatic Species",
        name: "Sea Lion",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/074/809/862/small/a-sea-lion-on-the-beach-photo.jpg",
        lifeSpan: "15-30 years",
        origin: "Coastal regions of the Pacific and Southern Oceans",
        description: "Sea lions are marine mammals with external ear flaps and large front flippers. They are excellent swimmers and often gather in large groups on rocky shores.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Sea_lion"
    },
    {
        id: "AQUA024",
        category: "Aquatic Species",
        name: "Walrus",
        imageUrl: "https://i1.pickpik.com/photos/94/56/852/pacific-walrus-portrait-bull-head-preview.jpg",
        lifeSpan: "30-40 years",
        origin: "Arctic regions",
        description: "Walruses are large marine mammals recognised by their long tusks and thick whiskers. They use their sensitive whiskers to locate shellfish and other food on the ocean floor.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Walrus"
    },
    {
        id: "REPT001",
        category: "Reptiles",
        name: "Cobra",
        imageUrl: "https://media.istockphoto.com/id/538052908/photo/king-cobra.jpg?s=612x612&w=0&k=20&c=KQ3taav1skIY4tPf_8xUDuFYJom7c2zU7F1VPHYEDM0=",
        lifeSpan: "20-30 years",
        origin: "Africa and Asia",
        description: "Cobras are venomous snakes recognised by their expandable hood and defensive posture. They use venom to capture prey and protect themselves from threats.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Cobra"
    },
    {
        id: "REPT002",
        category: "Reptiles",
        name: "Python",
        imageUrl: "https://media.istockphoto.com/id/487506120/photo/reticulated-python.jpg?s=612x612&w=0&k=20&c=Kiq69SnelQIakIoNWrmUD0jTmVKkG2KAarG3JYHLBw0=",
        lifeSpan: "20-30 years",
        origin: "Africa, Asia and Australia",
        description: "Pythons are non-venomous snakes that kill their prey by constriction. They are powerful hunters that feed on birds, mammals and other animals.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Pythonidae"
    },
    {
        id: "REPT003",
        category: "Reptiles",
        name: "Anaconda",
        imageUrl: "https://png.pngtree.com/thumb_back/fh260/background/20251108/pngtree-a-large-yellow-anaconda-coiled-on-moss-covered-branch-in-lush-image_20282124.webp",
        lifeSpan: "10-30 years",
        origin: "South America",
        description: "Anacondas are large, powerful snakes that spend much of their time in water. They hunt fish, birds, mammals and other aquatic animals.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Anaconda"
    },
    {
        id: "REPT004",
        category: "Reptiles",
        name: "Viper",
        imageUrl: "https://media.istockphoto.com/id/108350615/photo/eyelash-viper-coiled-to-strike.jpg?s=612x612&w=0&k=20&c=888nez9vpv0AX-ou3D1u7sqRrrFwzPPKqH_5xFBZD_0=",
        lifeSpan: "10-20 years",
        origin: "Africa, Asia, Europe and the Americas",
        description: "Vipers are venomous snakes known for their long, hinged fangs and triangular heads. They use specialised venom to capture and immobilise their prey.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Viperidae"
    },
    {
        id: "REPT005",
        category: "Reptiles",
        name: "Rattlesnake",
        imageUrl: "https://media.istockphoto.com/id/139907077/photo/rattlesnake.jpg?s=612x612&w=0&k=20&c=BfIyBSmt4BKjS4J6ImYnknl9rfyXCOEslTB-44W_Q2s=",
        lifeSpan: "10-25 years",
        origin: "North and South America",
        description: "Rattlesnakes are venomous snakes recognised by the distinctive rattle at the end of their tails. They shake their tails to produce a warning sound when threatened.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Rattlesnake"
    },
    {
        id: "REPT006",
        category: "Reptiles",
        name: "Boa",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/069/394/520/small_2x/emerald-tree-boa-coiled-on-branch-close-up-photo.jpg",
        lifeSpan: "20-30 years",
        origin: "Central and South America",
        description: "Boas are non-venomous snakes that capture their prey by wrapping their bodies around it. They live in forests, grasslands and other warm habitats.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Boa_(snake)"
    },
    {
        id: "REPT007",
        category: "Reptiles",
        name: "Garter Snake",
        imageUrl: "https://media.istockphoto.com/id/1352055231/photo/san-francisco-garter-snakes-endemic-of-california.jpg?s=612x612&w=0&k=20&c=7wQ3ansjw63BexT3EJJkNdUXFXWRBNPUTGFMcILKmS8=",
        lifeSpan: "4-10 years",
        origin: "North America",
        description: "Garter snakes are slender snakes commonly found near wetlands, forests and grasslands. They feed on insects, worms, amphibians and small fish.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Garter_snake"
    },
    {
        id: "REPT008",
        category: "Reptiles",
        name: "Rat Snake",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zamenis_longissimus.jpg?utm_source=simple.wikipedia.org&utm_campaign=index&utm_content=original",
        lifeSpan: "10-20 years",
        origin: "Asia, Europe and North America",
        description: "Rat snakes are mostly non-venomous snakes that help control rodent populations. They are excellent climbers and often live in forests, farms and grasslands.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Rat_snake"
    },
    {
        id: "REPT009",
        category: "Reptiles",
        name: "Gecko",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqZlD5oOdTAQ4i5tDjR3_P7ELAFhoUo1ySO0FjmM4vExmfUtHhsQMj5lOy&s=10",
        lifeSpan: "5-15 years",
        origin: "Tropical and subtropical regions worldwide",
        description: "Geckos are small to medium-sized lizards known for their climbing abilities and specialised toe pads. Many species produce unique sounds and are active during the night.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Gecko"
    },
    {
        id: "REPT010",
        category: "Reptiles",
        name: "Iguana",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpD_6aNbf4F7EydTmm_Ipq0MRJgng3VC6CnCS-T8Ks2AWOFQHVMN1-eM8&s=10",
        lifeSpan: "10-20 years",
        origin: "Central and South America and the Caribbean",
        description: "Iguanas are large lizards recognised by their long tails and spiny backs. Many species are herbivorous and spend considerable time climbing trees.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Iguana"
    },
    {
        id: "REPT011",
        category: "Reptiles",
        name: "Chameleon",
        imageUrl: "https://t4.ftcdn.net/jpg/01/77/45/71/360_F_177457159_3dnxkG0rPQbG7u9mSZbaoSjwBX7mwWtq.jpg",
        lifeSpan: "2-10 years",
        origin: "Africa, Madagascar, Europe and Asia",
        description: "Chameleons are lizards famous for their independently moving eyes and long sticky tongues. They can change their skin colours for communication, temperature regulation and camouflage.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Chameleon"
    },
    {
        id: "REPT012",
        category: "Reptiles",
        name: "Monitor Lizard",
        imageUrl: "https://cdn.britannica.com/55/166955-050-7FFD504D/nile-monitor-varanus-niloticus-at-lake-manyara-park-tanzania-africa.jpg",
        lifeSpan: "10-25 years",
        origin: "Africa, Asia and Australia",
        description: "Monitor lizards are large reptiles with strong limbs, long tails and forked tongues. They are active hunters that feed on insects, eggs, birds and small mammals.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Monitor_lizard"
    },
    {
        id: "REPT013",
        category: "Reptiles",
        name: "Skink",
        imageUrl: "https://www.reptilecymru.co.uk/wp-content/uploads/2021/05/Pacific-Blue-Tailed-Skink-1.png",
        lifeSpan: "5-20 years",
        origin: "Africa, Asia, Australia and the Americas",
        description: "Skinks are lizards with smooth, shiny scales and elongated bodies. Many species live under rocks, fallen leaves and loose soil while searching for insects.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Skink"
    },
    {
        id: "REPT014",
        category: "Reptiles",
        name: "Komodo Dragon",
        imageUrl: "https://media.istockphoto.com/id/676518196/photo/komodo-dragon-is-on-the-ground.jpg?s=612x612&w=0&k=20&c=hZx-vPedfdF0ynrQqpGA8Ds8_RfKn_gHNjkxpaDN6so=",
        lifeSpan: "20-30 years",
        origin: "Indonesian islands",
        description: "The Komodo dragon is the largest living species of lizard in the world. It is a powerful predator with sharp claws, strong jaws and a keen sense of smell.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Komodo_dragon"
    },
    {
        id: "REPT015",
        category: "Reptiles",
        name: "Bearded Dragon",
        imageUrl: "https://media.istockphoto.com/id/938340396/photo/a-portrait-of-a-central-bearded-bartagame.jpg?s=612x612&w=0&k=20&c=yNPyIxhzMU3_WbIOSBiU5K59U8Bk52C4dgaihgMvhmw=",
        lifeSpan: "8-15 years",
        origin: "Australia",
        description: "Bearded dragons are medium-sized lizards recognised by the spiny scales around their throats. They can flatten and darken their throat area when threatened or displaying dominance.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Bearded_dragon"
    },
    {
        id: "REPT016",
        category: "Reptiles",
        name: "Anole",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhPc_QUMb_4F9uS9HaLUPNcOmuFF1eNbgUSlwQ4l9mnmvPe3bE8UfAtDs&s=10",
        lifeSpan: "2-8 years",
        origin: "The Americas and Caribbean",
        description: "Anoles are small, agile lizards commonly found on trees, shrubs and walls. Many males display colourful throat fans called dewlaps during territorial and mating displays.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Anolis"
    },
    {
        id: "REPT017",
        category: "Reptiles",
        name: "Garden Lizard",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVJ4HsRGX0mRSj1B17mm52n0v29QyUMJa7wRy23Vwk_u5w8xMLpzDDr_c&s=10",
        lifeSpan: "3-8 years",
        origin: "South and Southeast Asia",
        description: "Garden lizards are commonly found in gardens, forests and open areas across Asia. They feed mainly on insects and males often display bright colours during breeding season.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Oriental_garden_lizard"
    },
    {
        id: "REPT018",
        category: "Reptiles",
        name: "Gila Monster",
        imageUrl: "https://thumbs.dreamstime.com/b/stunning-gila-monster-portrait-vibrant-venomous-desert-reptile-natural-habitat-wildlife-photography-heloderma-suspectum-403773705.jpg",
        lifeSpan: "20-30 years",
        origin: "Southwestern United States and northwestern Mexico",
        description: "The Gila monster is a venomous lizard recognised by its colourful black, orange and pink scales. It spends much of its time underground and feeds on eggs, small animals and birds.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Gila_monster"
    },
    {
        id: "REPT019",
        category: "Reptiles",
        name: "Crocodile",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPzPoSEggoMTG7Pakiooi1IHE14KPaieKuhKtqk2yY8Q&s=10",
        lifeSpan: "50-70 years",
        origin: "Africa, Asia, Australia and the Americas",
        description: "Crocodiles are large semi-aquatic reptiles with powerful jaws and muscular tails. They are skilled ambush predators that live in rivers, lakes and coastal habitats.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Crocodile"
    },
    {
        id: "REPT020",
        category: "Reptiles",
        name: "Alligator",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAaEkVGBVf9E66ohWaNWC7yp1qWJTmnE2fviLQlzGkGlGYkGVQVR5Bcqy_&s=10",
        lifeSpan: "30-50 years",
        origin: "United States and China",
        description: "Alligators are large semi-aquatic reptiles with broad, rounded snouts and powerful tails. They inhabit freshwater wetlands, rivers and lakes.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Alligator"
    },
    {
        id: "REPT021",
        category: "Reptiles",
        name: "Caiman",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQLVjP0TPhEhz7mYClk8C5dNKU3m16Sk0PWZPRZ0EfZw&s=10",
        lifeSpan: "20-40 years",
        origin: "Central and South America",
        description: "Caimans are crocodilian reptiles commonly found in rivers, swamps and wetlands. They hunt fish, insects, birds and other small animals.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Caiman"
    },
    {
        id: "REPT022",
        category: "Reptiles",
        name: "Gharial",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS2i4Z0kOe4EnfpXmzDYEfJqiO5TfB0NpBFVu7OGG-vg&s=10",
        lifeSpan: "40-60 years",
        origin: "Indian subcontinent",
        description: "The gharial is a crocodilian recognised by its extremely long and narrow snout. It is primarily a fish-eater and lives in freshwater river systems.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Gharial"
    },
    {
        id: "REPT023",
        category: "Reptiles",
        name: "Tortoise",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRloR2SLbNRtkYGUXI7FeUTN6aMFNVTI_8-7oojigOlM03g2h_1Anb3lkoQ&s=10",
        lifeSpan: "50-150+ years",
        origin: "Africa, Asia, Europe and the Americas",
        description: "Tortoises are land-dwelling reptiles protected by strong, dome-shaped shells. Most species feed on plants, grasses and fruits and are known for their slow movement and long lifespans.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Tortoise"
    },
    {
        id: "REPT024",
        category: "Reptiles",
        name: "Terrapin",
        imageUrl: "https://media.istockphoto.com/id/618459240/photo/diamondback-terrapin-turtle.jpg?s=612x612&w=0&k=20&c=j8tJhsbuSfwNUf7brwXCbloM8nFpiSOZo4lQd6Xl8X0=",
        lifeSpan: "20-40 years",
        origin: "Freshwater and brackish habitats worldwide",
        description: "Terrapins are turtles that typically live in freshwater or brackish environments. They have protective shells and feed on aquatic plants, insects, fish and other small animals.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Terrapin"
    },
    {
        id: "INSE001",
        category: "Insects",
        name: "Ant",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/073/255/458/small/a-close-up-macro-shot-of-a-group-of-ants-working-together-to-carry-their-prey-free-photo.jpg",
        lifeSpan: "Several weeks to several years",
        origin: "Worldwide",
        description: "Ants are social insects that live together in organised colonies with specialised roles. They communicate using chemical signals and work together to collect food and protect their nests.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Ant"
    },
    {
        id: "INSE002",
        category: "Insects",
        name: "Honeybee",
        imageUrl: "https://images.pexels.com/photos/40320255/pexels-photo-40320255.jpeg?_gl=1*me7ar*_ga*MTg3NTUxODQyOS4xNzk2MjkyMTQw*_ga_8JE65Q40S6*czE3OTY0NjMxMjYkbzMkZzAkdDE3OTY0NjMxMjYkajYwJGwwJGgw",
        lifeSpan: "5-6 weeks to several years",
        origin: "Worldwide",
        description: "Honeybees are social insects known for producing honey and collecting nectar from flowers. They play an important role in pollination and help many plants reproduce.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Honey_bee"
    },
    {
        id: "INSE003",
        category: "Insects",
        name: "Butterfly",
        imageUrl: "https://media.istockphoto.com/id/1283760778/photo/monarch-delight.jpg?s=612x612&w=0&k=20&c=RJ_fueNVWPIkFTS-rE8yi60R9N86jIEdgFTRj2h6-To=",
        lifeSpan: "2 weeks to several months",
        origin: "Worldwide except Antarctica",
        description: "Butterflies are colourful insects with large wings covered in tiny scales. They undergo complete metamorphosis, developing through egg, caterpillar, pupa and adult stages.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Butterfly"
    },
    {
        id: "INSE004",
        category: "Insects",
        name: "Ladybug",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn-Sh5K15E88-KNJDF3tHNKIasW-CULKgYOxY_VzwvXTU2VQLTf1ndd6Y&s=10",
        lifeSpan: "1-2 years",
        origin: "Worldwide",
        description: "Ladybugs are small, rounded beetles commonly recognised by their colourful spotted wing covers. They help farmers and gardeners by feeding on plant pests such as aphids.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Coccinellidae"
    },
    {
        id: "INSE005",
        category: "Insects",
        name: "Dragonfly",
        imageUrl: "https://media.istockphoto.com/id/2270455615/photo/macro-photograph-of-a-blue-dragonfly-perched-on-a-curved-dry-stem.jpg?s=612x612&w=0&k=20&c=LNtgECs0IkEG2hdjUSWDI56EJiZ7gxBeNaotHqz2H1U=",
        lifeSpan: "Several months to several years",
        origin: "Worldwide except Antarctica",
        description: "Dragonflies are flying insects with large eyes, long bodies and two pairs of transparent wings. They are skilled aerial hunters that feed on mosquitoes and other small insects.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Dragonfly"
    },
    {
        id: "INSE006",
        category: "Insects",
        name: "Praying Mantis",
        imageUrl: "https://images.pexels.com/photos/32806166/pexels-photo-32806166/free-photo-of-close-up-of-a-green-praying-mantis-on-wood-surface.jpeg",
        lifeSpan: "6-12 months",
        origin: "Worldwide, especially tropical regions",
        description: "Praying mantises are predatory insects recognised by their triangular heads and folded front legs. They remain still while hunting and quickly catch other insects with their specialised forelegs.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Mantis"
    },
    {
        id: "INSE007",
        category: "Insects",
        name: "Grasshopper",
        imageUrl: "https://media.istockphoto.com/id/157580232/photo/a-bright-green-grasshopper-on-an-leaf.jpg?s=612x612&w=0&k=20&c=jcFfL26l-qV2iRdXOMgkobNn4IGa27Itj6FI8CqFELQ=",
        lifeSpan: "2-12 months",
        origin: "Worldwide except Antarctica",
        description: "Grasshoppers are plant-eating insects with strong hind legs designed for jumping. Some species gather in large swarms and can cause significant damage to crops.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Grasshopper"
    },
    {
        id: "INSE008",
        category: "Insects",
        name: "Cricket",
        imageUrl: "https://media.istockphoto.com/id/2224738874/photo/closeup-on-a-male-roesels-bush-cricket-katydid-roeseliana-roeselii-sitting-in-grass.jpg?s=612x612&w=0&k=20&c=2IYJ1UDlaSp52G6r-g7Et8Ckakw89zHW-0LnJA1GQTQ=",
        lifeSpan: "2-3 months",
        origin: "Worldwide",
        description: "Crickets are insects known for the chirping sounds produced by rubbing their wings together. They are mostly active at night and feed on plants, fungi and small organic materials.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Cricket_(insect)"
    },
    {
        id: "INSE009",
        category: "Insects",
        name: "Mosquito",
        imageUrl: "https://media.istockphoto.com/id/2217619966/photo/asian-tiger-mosquito-biting-human-skin-spreading-diseases.jpg?s=612x612&w=0&k=20&c=fVXPxXU0YJbJQYtmfZBGXCoIy1_-9qQDIwr820XPHpg=",
        lifeSpan: "1-2 weeks for males; several weeks for females",
        origin: "Worldwide except Antarctica",
        description: "Mosquitoes are small flying insects that commonly breed in standing water. Female mosquitoes of many species feed on blood and can transmit diseases such as malaria and dengue.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Mosquito"
    },
    {
        id: "INSE010",
        category: "Insects",
        name: "Housefly",
        imageUrl: "https://media.istockphoto.com/id/115913666/photo/blue-fly-with-red-eyes-on-blade-of-grass.jpg?s=612x612&w=0&k=20&c=AREtr8dzlKZEH2PDmGIN8_uK9hMSZyq8MvW_xDwpJwU=",
        lifeSpan: "15-30 days",
        origin: "Worldwide",
        description: "Houseflies are common insects frequently found around human settlements. They feed on a variety of organic materials and can spread disease-causing microorganisms.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Housefly"
    },
    {
        id: "INSE011",
        category: "Insects",
        name: "Firefly",
        imageUrl: "https://static.vecteezy.com/system/resources/previews/076/721/146/non_2x/firefly-on-a-wet-green-leaf-free-photo.jpg",
        lifeSpan: "Several months to about one year",
        origin: "Worldwide except Antarctica",
        description: "Fireflies are beetles known for producing glowing light through a natural chemical reaction called bioluminescence. They use their flashing lights mainly to communicate and attract mates.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Firefly"
    },
    {
        id: "INSE012",
        category: "Insects",
        name: "Cockroach",
        imageUrl: "https://media.istockphoto.com/id/1218422108/photo/selective-focus-of-cockroach-on-the-cement-floor-close-up-of-cockroach-on-street-insects-on.jpg?s=612x612&w=0&k=20&c=s87O-vy6SczJMbE_BO3TQi_BR_i5J0SAzLL8YL8i4pQ=",
        lifeSpan: "Several months to 2 years",
        origin: "Worldwide",
        description: "Cockroaches are resilient insects with flattened bodies, long antennae and six legs. They commonly live in warm environments and feed on a wide variety of organic materials.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Cockroach"
    },
    {
        id: "INSE013",
        category: "Insects",
        name: "Termite",
        imageUrl: "https://media.istockphoto.com/id/2215807841/photo/termites-destroying-wood-close-up-of-worker-termites-feeding.jpg?s=612x612&w=0&k=20&c=hy5egqxVEArsxx_FHglUgyvfDFI5dDUZNOjlvFYE0us=",
        lifeSpan: "Several months to several years",
        origin: "Worldwide, especially tropical regions",
        description: "Termites are social insects that live in colonies containing workers, soldiers and reproductive members. They feed mainly on cellulose found in wood and plant materials.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Termite"
    },
    {
        id: "INSE014",
        category: "Insects",
        name: "Wasp",
        imageUrl: "https://cdn.britannica.com/07/151907-050-E4F42F54/Paper-wasp-plant-sap.jpg",
        lifeSpan: "Several weeks to one year",
        origin: "Worldwide except Antarctica",
        description: "Wasps are insects with slender bodies and narrow waists, and many species have the ability to sting. They help control insect populations and some species also contribute to pollination.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Wasp"
    },
    {
        id: "INSE015",
        category: "Insects",
        name: "Hornet",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/009/181/284/small_2x/close-up-yellow-stripped-wasp-on-leaf-free-photo.jpg",
        lifeSpan: "Several weeks to one year",
        origin: "Asia, Europe, Africa and North America",
        description: "Hornets are large social wasps that usually build paper-like nests in sheltered locations. They hunt other insects and use their powerful stings to defend their colonies.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Hornet"
    },
    {
        id: "INSE016",
        category: "Insects",
        name: "Bumblebee",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQArF_jauo3hv6Z70cGlM35vp38owmpek4lyrf-yCnXKJDhHwx861aAH3sN&s=10",
        lifeSpan: "Several weeks to one year",
        origin: "North America, Europe, Asia and South America",
        description: "Bumblebees are large, hairy bees recognised by their rounded bodies and buzzing flight. They are important pollinators and can release pollen from flowers through a process called buzz pollination.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Bumblebee"
    },
    {
        id: "INSE017",
        category: "Insects",
        name: "Moth",
        imageUrl: "https://media.istockphoto.com/id/182852543/photo/macro-insect-pecks-skipper-moth.jpg?s=612x612&w=0&k=20&c=5If6WWPdsRIYEgwrsmUXtZWyQRz9yIbIk44Ok--4GHc=",
        lifeSpan: "Several days to several months",
        origin: "Worldwide",
        description: "Moths are insects closely related to butterflies and are often active during the night. Many species have feathery antennae and are attracted to artificial lights.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Moth"
    },
    {
        id: "INSE018",
        category: "Insects",
        name: "Cicada",
        imageUrl: "https://media.istockphoto.com/id/510843974/photo/cicada-eating-leaves.jpg?s=612x612&w=0&k=20&c=5FwqaeAjPntxE9xNv-yRgz3UF0jcylY3ov5DPslJemY=",
        lifeSpan: "2-17 years",
        origin: "Worldwide except Antarctica",
        description: "Cicadas are insects known for the loud buzzing and clicking sounds produced by males. Many species spend a large part of their lives underground as nymphs before emerging as adults.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Cicada"
    },
    {
        id: "INSE019",
        category: "Insects",
        name: "Stick Insect",
        imageUrl: "https://static.vecteezy.com/system/resources/previews/070/255/157/large_2x/brown-stick-insect-branch-close-up-insect-with-long-legs-and-antennae-natural-camouflage-forest-environment-detailed-macrography-showing-texture-and-structure-peaceful-outdoor-scene-with-free-photo.jpeg",
        lifeSpan: "Several months to 2 years",
        origin: "Tropical and temperate regions worldwide",
        description: "Stick insects have long, slender bodies that resemble twigs and branches. Their natural camouflage helps them hide from predators among plants and trees.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Phasmatodea"
    },
    {
        id: "INSE020",
        category: "Insects",
        name: "Dung Beetle",
        imageUrl: "https://media.istockphoto.com/id/503489376/photo/two-plugging-dung-beetles.jpg?s=612x612&w=0&k=20&c=GKkadBDZxlHpinDtCtUQl1-2JotNbTnXIwD_2Qs7-tM=",
        lifeSpan: "Several months to 3 years",
        origin: "Worldwide except Antarctica",
        description: "Dung beetles are beetles that feed on or bury animal dung for food and reproduction. They help recycle nutrients, improve soil quality and reduce waste in ecosystems.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Dung_beetle"
    },
    {
        id: "INSE021",
        category: "Insects",
        name: "Flea",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/082/294/113/small/macro-shot-of-a-flea-crawling-through-animal-fur-photo.jpg",
        lifeSpan: "2-3 months",
        origin: "Worldwide",
        description: "Fleas are tiny, wingless insects with powerful hind legs that allow them to jump long distances. They survive by feeding on the blood of mammals and birds.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Flea"
    },
    {
        id: "INSE022",
        category: "Insects",
        name: "Aphid",
        imageUrl: "https://a-z-animals.com/media/2022/09/Yellow-Aphids-3.jpg",
        lifeSpan: "Several weeks to a few months",
        origin: "Worldwide",
        description: "Aphids are small, soft-bodied insects that feed on plant sap using specialised mouthparts. They reproduce rapidly and can damage crops and garden plants.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Aphid"
    },
    {
        id: "INSE023",
        category: "Insects",
        name: "Earwig",
        imageUrl: "https://cfaes-contenthub.org.ohio-state.edu/sites/default/files/styles/16_9/public/2026-11/ENT-0109-SM%20copy.jpg.webp?h=df3c6bf4&itok=--uJAMF9",
        lifeSpan: "Several months to one year",
        origin: "Worldwide",
        description: "Earwigs are slender insects recognised by the curved pincers at the end of their abdomen. They commonly hide in dark, moist places and feed on plants and small insects.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Earwig"
    },
    {
        id: "INSE024",
        category: "Insects",
        name: "Silverfish",
        imageUrl: "https://media.istockphoto.com/id/2216290425/photo/silverfish-insect-crawling-on-stone-surface.jpg?s=612x612&w=0&k=20&c=Og46eHg_jjNVlyBXQFSKZZYv8JmXBK7Ddi3SkkfQ_Ig=",
        lifeSpan: "2-8 years",
        origin: "Worldwide",
        description: "Silverfish are small, wingless insects with shiny silver-coloured scales and elongated bodies. They prefer damp environments and feed on materials containing starch and carbohydrates.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Silverfish"
    },
    {
        id: "RODE001",
        category: "Rodents",
        name: "House Mouse",
        imageUrl: "https://images.pexels.com/photos/18051401/pexels-photo-18051401/free-photo-of-close-up-photo-of-brown-house-mouse-eating-on-pavement.jpeg",
        lifeSpan: "1-3 years",
        origin: "Central Asia",
        description: "House mice are small rodents commonly found near human settlements. They have sharp front teeth and feed on seeds, grains and various food materials.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/House_mouse"
    },
    {
        id: "RODE002",
        category: "Rodents",
        name: "Brown Rat",
        imageUrl: "https://images.pexels.com/photos/1010268/pexels-photo-1010268.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200",
        lifeSpan: "2-3 years",
        origin: "Northern China and Mongolia",
        description: "Brown rats are adaptable rodents commonly found in cities, farms and underground burrows. They are excellent swimmers and feed on grains, fruits and other available food.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Brown_rat"
    },
    {
        id: "RODE003",
        category: "Rodents",
        name: "Black Rat",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJci55FYGK1qK-9BslrDjgqaeepeeKmqnQHoNm47QBpQ&s=10",
        lifeSpan: "2-3 years",
        origin: "South Asia",
        description: "Black rats are agile rodents with slender bodies, large ears and long tails. They are excellent climbers and often live in trees, buildings and storage areas.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Black_rat"
    },
    {
        id: "RODE004",
        category: "Rodents",
        name: "Eastern Gray Squirrel",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxXbT-KeMkkPoEqjWaxjzX11M3XfrmdJyY0gxPvG8cTw&s=10",
        lifeSpan: "6-12 years",
        origin: "Eastern North America",
        description: "Eastern gray squirrels are tree-dwelling rodents with bushy tails and gray fur. They collect and bury nuts and seeds, helping forests regenerate naturally.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Eastern_gray_squirrel"
    },
    {
        id: "RODE005",
        category: "Rodents",
        name: "Indian Palm Squirrel",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHrr2Xq4lGmP8aCCT7fA8kpZ2K7OcMrqqe8of1W29yn-inBRmWmFg9HxE&s=10",
        lifeSpan: "2-5 years",
        origin: "Indian subcontinent",
        description: "Indian palm squirrels are small rodents recognised by three distinctive white stripes along their backs. They commonly live in gardens and trees and feed on fruits, seeds and insects.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Indian_palm_squirrel"
    },
    {
        id: "RODE006",
        category: "Rodents",
        name: "Red Squirrel",
        imageUrl: "https://the-yorkshireman.com/wp-content/uploads/2021/06/pearse-o-halloran-OPEcO8M_m7U-unsplash.jpg",
        lifeSpan: "3-7 years",
        origin: "Europe and northern Asia",
        description: "Red squirrels are small tree-dwelling rodents with reddish fur and bushy tails. They feed mainly on seeds, nuts, berries and fungi.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Red_squirrel"
    },
    {
        id: "RODE007",
        category: "Rodents",
        name: "Eurasian Beaver",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWD9eIJ4RkScWzWk7CjrZrFXtRAw9AZhInpC6lGzIItQ&s=10",
        lifeSpan: "10-15 years",
        origin: "Europe and northern Asia",
        description: "Eurasian beavers are large aquatic rodents known for their webbed hind feet and flat tails. They build dams and lodges along rivers and feed on tree bark, leaves and aquatic plants.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Eurasian_beaver"
    },
    {
        id: "RODE008",
        category: "Rodents",
        name: "Groundhog",
        imageUrl: "https://h2.gifposter.com/bingImages/GroundhogThree_EN-US2975789647_1920x1080.jpg",
        lifeSpan: "3-6 years",
        origin: "Eastern North America",
        description: "Groundhogs are large burrowing rodents belonging to the marmot family. They hibernate during winter and feed mainly on grasses, leaves and other plants.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Groundhog"
    },
    {
        id: "RODE009",
        category: "Rodents",
        name: "Prairie Dog",
        imageUrl: "https://media.istockphoto.com/id/177330168/photo/group-of-prairie-dogs-standing-upright.jpg?s=612x612&w=0&k=20&c=XA8GA5F6ipUAW-s_sAmd7mYF5eZgzlTYY82n2iISJ8s=",
        lifeSpan: "3-5 years",
        origin: "North American grasslands",
        description: "Prairie dogs are social rodents that live in large underground colonies called towns. They communicate using different calls and feed mainly on grasses and other plants.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Prairie_dog"
    },
    {
        id: "RODE010",
        category: "Rodents",
        name: "Eastern Chipmunk",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCBnK8hpjvyiJscD1ZDQgBU2domTNJ7wGsi9Xl1dRCOA&s=10",
        lifeSpan: "2-8 years",
        origin: "Eastern North America",
        description: "Eastern chipmunks are small ground-dwelling rodents recognised by their striped backs and cheek pouches. They collect and store nuts, seeds and other food in underground burrows.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Eastern_chipmunk"
    },
    {
        id: "RODE025",
        category: "Rodents",
        name: "Flying Squirrel",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS21Sf-FivpOcD_ebmmHxMlBZCoA8L4GH3qWqRQOdM2NA&s=10",
        lifeSpan: "5-10 years",
        origin: "North America, Europe and Asia",
        description: "Flying squirrels are nocturnal rodents with a skin membrane between their limbs that allows them to glide between trees. They feed on nuts, fruits, seeds and insects.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Flying_squirrel"
    },
    {
        id: "RODE012",
        category: "Rodents",
        name: "Rabbit",
        imageUrl: "https://media.istockphoto.com/id/1665827728/photo/grey-small-hare-eating-grass-on-summer-field-wild-rabbit-in-nature.jpg?s=612x612&w=0&k=20&c=URE6pEwdKq6rbd5qX6bzoKV3xW5LjLJdJ35Uo4DZS2E=",
        lifeSpan: "8-12 years",
        origin: "Europe and parts of Asia",
        description: "Rabbits are small mammals with long ears, powerful hind legs and soft fur. They are herbivores that feed on grasses, leaves and vegetables.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Rabbit"
    },
    {
        id: "RODE013",
        category: "Rodents",
        name: "Capybara",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTKr-LSOcfqOHWCFnCMmPCWqiKvdeJtQRg9UelJ7lbpVXbj84tqHjFUA67&s=10",
        lifeSpan: "8-10 years",
        origin: "South America",
        description: "Capybaras are the largest living rodents in the world and are excellent swimmers. They live near rivers and wetlands in social groups and feed mainly on grasses and aquatic plants.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Capybara"
    },
    {
        id: "RODE014",
        category: "Rodents",
        name: "Guinea Pig",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgO4WNWN8qanOOSDC7rRBw6d-9v1CBI2pEuIM7PMD3vA&s=10",
        lifeSpan: "4-8 years",
        origin: "Andes region of South America",
        description: "Guinea pigs are small, social rodents with compact bodies and short legs. They are herbivores that feed on grasses, vegetables and hay.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Guinea_pig"
    },
    {
        id: "RODE015",
        category: "Rodents",
        name: "Golden Hamster",
        imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/056/303/488/small/cute-hamster-sitting-on-a-bed-of-autumn-leaves-with-a-soft-sunset-glow-in-the-background-photo.jpg",
        lifeSpan: "2-3 years",
        origin: "Syria",
        description: "Golden hamsters are small nocturnal rodents known for their cheek pouches and golden-brown fur. They collect food in their pouches and store it inside underground burrows.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Golden_hamster"
    },
    {
        id: "RODE016",
        category: "Rodents",
        name: "Mongolian Gerbil",
        imageUrl: "https://media.istockphoto.com/id/2236599943/photo/close-up-photo-of-fat-tailed-gerbil.jpg?s=612x612&w=0&k=20&c=zWXeLEu5BfY5thm6rwNQIF83jbXlFLPwuasKuQvdjQs=",
        lifeSpan: "2-5 years",
        origin: "Mongolia and northern China",
        description: "Mongolian gerbils are small desert rodents with long hind legs and furry tails. They live in underground burrows and survive in dry environments by conserving water.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Mongolian_gerbil"
    },
    {
        id: "RODE017",
        category: "Rodents",
        name: "Long-tailed Chinchilla",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuucgnqTuDsjan8UdCWQwyMpkbUUlMRSKthi__H-RPYA&s=10",
        lifeSpan: "10-20 years",
        origin: "Andes Mountains of Chile",
        description: "Long-tailed chinchillas are small rodents with extremely soft, dense fur and large ears. They inhabit rocky mountain environments and feed mainly on grasses, leaves and seeds.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Long-tailed_chinchilla"
    },
    {
        id: "RODE018",
        category: "Rodents",
        name: "North American Porcupine",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6t2nj_hYBDtTuEQqolnNBVbnzSF8B3W8VAHYkDWa4LQ&s=10",
        lifeSpan: "5-15 years",
        origin: "North America",
        description: "North American porcupines are large rodents covered with sharp protective quills. They are mainly tree-dwelling herbivores that feed on bark, leaves and twigs.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/North_American_porcupine"
    },
    {
        id: "RODE019",
        category: "Rodents",
        name: "Indian Crested Porcupine",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1UKfFQE55glmiZfz5_k3Vg0pSu2h936cpUEskxx0yydrvs2eJcRgh0eE&s=10",
        lifeSpan: "10-15 years",
        origin: "Indian subcontinent and parts of western Asia",
        description: "Indian crested porcupines are large nocturnal rodents with long black-and-white striped quills. They live in burrows and feed on roots, fruits, vegetables and other plant materials.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Indian_crested_porcupine"
    },
    {
        id: "RODE020",
        category: "Rodents",
        name: "Muskrat",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFS3iLh9fN0tCNiBuE_Hiy14VdWaemytUF5qMPZWe9nQ&s=10",
        lifeSpan: "3-4 years",
        origin: "North America",
        description: "Muskrats are semi-aquatic rodents with dense brown fur and long, flattened tails. They inhabit wetlands and build shelters among aquatic vegetation while feeding on plants and roots.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Muskrat"
    },
    {
        id: "RODE021",
        category: "Rodents",
        name: "Meadow Vole",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYj1I6eITlGovDI4iuz1CWifj48IuXGnofQYA9GYq4Fg&s=10",
        lifeSpan: "2-16 months",
        origin: "North America",
        description: "Meadow voles are small rodents with short tails and compact bodies. They live in grassy fields and create surface runways while feeding on grasses, seeds and roots.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Meadow_vole"
    },
    {
        id: "RODE022",
        category: "Rodents",
        name: "Norway Lemming",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBhiwNuudV7u_RbV5NJ55ckpTLqWjTsRBs96QKqZ4Qaw&s=10",
        lifeSpan: "1-2 years",
        origin: "Scandinavia and northwestern Russia",
        description: "Norway lemmings are small rodents adapted to cold tundra and mountain environments. They feed mainly on grasses, mosses and other vegetation and are known for their population fluctuations.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Norway_lemming"
    },
    {
        id: "RODE023",
        category: "Rodents",
        name: "Jerboa",
        imageUrl: "https://media.istockphoto.com/id/499978981/photo/jerboa-jaculus-jaculus.jpg?s=612x612&w=0&k=20&c=_CGxPI1zO3zOwuJ24EBrjjHALdviOdEtB_RXFEkB3jA=",
        lifeSpan: "2–6 years",
        origin: "North Africa and Asia",
        description: "Jerboas are small desert rodents known for their long hind legs and powerful jumping ability. They are mainly active at night and feed on seeds, plants, and insects.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Jerboa"
    },
    {
        id: "RODE024",
        category: "Rodents",
        name: "Coypu",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm_ZegxnfRhJhTA3EpmaF5NwYp7G8AXjjY6MZfQ6JygQ&s=10",
        lifeSpan: "3-6 years",
        origin: "South America",
        description: "Coypus, also called nutria, are large semi-aquatic rodents with webbed hind feet and orange front teeth. They live near freshwater habitats and feed mainly on aquatic plants and roots.",
        wikipediaUrl: "https://en.wikipedia.org/wiki/Coypu"
    }
]

const speciesContainer = document.getElementById('speciesContainer');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const selectedCategory = document.getElementById('selectedCategory');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const categoryCards = document.querySelectorAll(".category-card");

let currentCategory = "Animals";
let visibleSpeciesCount = 6;
const speciesPerLoad = 6;

function getFilteredSpecies() {
    let filteredSpecies = speciesDataSet.filter(species => {
        return species.category === currentCategory;
    });

    let searchText = searchInput.value.toLowerCase().trim();
    if (searchText !== "") {
        filteredSpecies = filteredSpecies.filter(species => {
            return species.name.toLowerCase().includes(searchText);
        });
    }
    return filteredSpecies;
}


function displaySpecies(speciesList) {
    speciesContainer.innerHTML = "";
    let visibleSpecies = speciesList.slice(0, visibleSpeciesCount);
    visibleSpecies.forEach(species => {
        let speciesCard = document.createElement("div");
        speciesCard.classList.add("species-card");
        speciesCard.innerHTML = `
            <img 
                src="${species.imageUrl}" 
                alt="${species.name}"
                class="species-image"
            />

            <div class="species-details">
                <h3>${species.name}</h3>
                <p class="species-description">
                    ${species.description}
                </p>
                <p><strong style="color: #41cc2f">Life Span:</strong> ${species.lifeSpan}</p>
                <p><strong style="color: #41cc2f">Origin:</strong> ${species.origin}</p>
                <a 
                    href="${species.wikipediaUrl}" 
                    target="_blank"
                    rel="noopener noreferrer"
                    class="more-info-btn"
                >
                    More Information →
                </a>
            </div>
        `;
        speciesContainer.appendChild(speciesCard);
    });

    if (visibleSpecies.length === 0) {
        speciesContainer.innerHTML = `
            <p class="no-results">
                No species found. <br/>
                Try another search!
            </p>
        `;
    }

    if (speciesList.length <= visibleSpeciesCount) {
        loadMoreBtn.style.display = "none";
    } else {
        loadMoreBtn.style.display = "inline-block";
    }
}

searchButton.addEventListener("click", () => {
    visibleSpeciesCount = 6;
    displaySpecies(getFilteredSpecies());

});


searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        visibleSpeciesCount = 6;
        displaySpecies(getFilteredSpecies());
    }
});


loadMoreBtn.addEventListener("click", () => {
    visibleSpeciesCount += speciesPerLoad;
    displaySpecies(getFilteredSpecies());
});

categoryCards.forEach(card => {
    card.addEventListener("click", () => {
        categoryCards.forEach(item => {
            item.classList.remove("active");
        });
        card.classList.add("active");
        currentCategory = card.dataset.category;
        selectedCategory.textContent = currentCategory;
        visibleSpeciesCount = 6;
        displaySpecies(getFilteredSpecies());
        document.getElementById("explore").scrollIntoView();
    });
});

categoryCards[0].classList.add("active");

displaySpecies(getFilteredSpecies());