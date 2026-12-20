/**
 * projects.js — Centralized project case studies for AI Image/Video Creation & Filmmaking
 */

import { shaders } from './shaders.js';

export const projects = [
  {
    slug: 'kaliya-daman',
    title: 'Kaliya Daman',
    group: 'Films & AR',
    category: 'AI Cinematic Episode',
    series: 'Krishna Leela · Episode',
    client: 'ISKCON Delhi',
    studio: 'Durlabh Darshan (TechXR Innovatives)',
    role: 'Visual Designer / Animator (intern)',
    // Ownership and credit, shown at the end of the case study
    rights:
      'Kaliya Daman was made by Durlabh Darshan (TechXR Innovatives) for ISKCON Delhi. I worked on it during my internship at Durlabh Darshan as a visual designer and animator. The episode, its characters and all footage shown here are the intellectual property of Durlabh Darshan (TechXR Innovatives) and are shown with credit, for portfolio purposes only.',
    note: 'Premiered in the ISKCON Delhi theatre',
    description:
      'The Kaliya Daman episode of Krishna Leela, made exclusively for ISKCON Delhi and premiered in its theatre. Young Krishna dives into the Yamuna, takes on the many-headed serpent Kaliya and dances on its hoods, then returns to Yashoda, Nanda Baba and his friends on the riverbank.',
    bullets: [
      'Visual design and animation across the episode, from the opening in Vrindavan to the sunset ending',
      'The underwater fight with Kaliya and Krishna’s dance on the serpent’s hoods',
      'Character shots of Krishna, Yashoda, Nanda Baba and the cowherd friends',
      'Shots built with Google Flow, Higgsfield and Hailuo AI, with Premiere Pro for the edit',
    ],
    skills: ['Google Flow', 'Higgsfield', 'Hailuo AI', 'Premiere Pro'],
    thumbnail: '/projects/kaliya-daman/thumbnail.webp',
    // Stills from the episode, grouped by part of the story (a few per part, start to end)
    stills: [
      { section: 'Night on the Yamuna', src: '/projects/kaliya-daman/stills/01-river-at-night.webp', caption: 'The Yamuna at night' },
      { section: 'Night on the Yamuna', src: '/projects/kaliya-daman/stills/02-many-heads.webp', caption: 'Kaliya’s many heads' },
      { section: 'Night on the Yamuna', src: '/projects/kaliya-daman/stills/monkey-on-the-bank.webp', caption: 'A watcher on the bank' },
      { section: 'Night on the Yamuna', src: '/projects/kaliya-daman/stills/monkey-on-the-branch.webp', caption: 'Above the rapids' },
      { section: 'Night on the Yamuna', src: '/projects/kaliya-daman/stills/03-kaliya-eye.webp', caption: 'Kaliya’s eye' },
      { section: 'Vrindavan', src: '/projects/kaliya-daman/stills/krishnas-eyes.webp', caption: 'Krishna’s eyes' },
      { section: 'Vrindavan', src: '/projects/kaliya-daman/stills/04-village-morning.webp', caption: 'Morning in Vrindavan' },
      { section: 'Vrindavan', src: '/projects/kaliya-daman/stills/05-friends-running.webp', caption: 'Krishna and his friends' },
      { section: 'Vrindavan', src: '/projects/kaliya-daman/stills/krishna-and-the-mango.webp', caption: 'Krishna and the mango' },
      { section: 'Vrindavan', src: '/projects/kaliya-daman/stills/gopis-with-mangoes.webp', caption: 'Mangoes for Krishna' },
      { section: 'Vrindavan', src: '/projects/kaliya-daman/stills/flute-in-the-lane.webp', caption: 'Flute in the village lane' },
      { section: 'Vrindavan', src: '/projects/kaliya-daman/stills/krishna-with-the-animals.webp', caption: 'Krishna with the animals by the river' },
      { section: 'Vrindavan', src: '/projects/kaliya-daman/stills/06-butter-thief.webp', caption: 'The butter thief' },
      { section: 'The storm', src: '/projects/kaliya-daman/stills/07-krishna-in-the-forest.webp', caption: 'Krishna senses the danger' },
      { section: 'The storm', src: '/projects/kaliya-daman/stills/the-sky-darkens.webp', caption: 'The storm breaks' },
      { section: 'The storm', src: '/projects/kaliya-daman/stills/the-old-tree.webp', caption: 'The old tree by the Yamuna' },
      { section: 'The storm', src: '/projects/kaliya-daman/stills/08-krishna-at-the-river.webp', caption: 'Out on the branch' },
      { section: 'The storm', src: '/projects/kaliya-daman/stills/09-friends-flee.webp', caption: 'His friends run for help' },
      { section: 'The fight', src: '/projects/kaliya-daman/stills/10-kaliya-jaws.webp', caption: 'Kaliya' },
      { section: 'The fight', src: '/projects/kaliya-daman/stills/swimming-deeper.webp', caption: 'Krishna swims deeper' },
      { section: 'The fight', src: '/projects/kaliya-daman/stills/face-to-face.webp', caption: 'Face to face with Kaliya' },
      { section: 'The fight', src: '/projects/kaliya-daman/stills/kaliyas-venom.webp', caption: 'Kaliya’s venom' },
      { section: 'The fight', src: '/projects/kaliya-daman/stills/11-underwater-chase.webp', caption: 'Underwater chase' },
      { section: 'The fight', src: '/projects/kaliya-daman/stills/kaliya-wakes.webp', caption: 'Kaliya stirs' },
      { section: 'The fight', src: '/projects/kaliya-daman/stills/12-coiled.webp', caption: 'Caught in the coils' },
      { section: 'The fight', src: '/projects/kaliya-daman/stills/yashoda-in-the-storm.webp', caption: 'Yashoda in the storm' },
      { section: 'The fight', src: '/projects/kaliya-daman/stills/nanda-in-the-storm.webp', caption: 'Nanda Baba in the storm' },
      { section: 'The dance', src: '/projects/kaliya-daman/stills/13-dance-on-hoods.webp', caption: 'Dance on the hoods' },
      { section: 'The dance', src: '/projects/kaliya-daman/stills/14-foot-on-hood.webp', caption: 'The final step' },
      { section: 'The dance', src: '/projects/kaliya-daman/stills/15-naginis-pray.webp', caption: 'Kaliya’s wives pray for mercy' },
      { section: 'The dance', src: '/projects/kaliya-daman/stills/16-glowing-footprints.webp', caption: 'Krishna’s footprints on Kaliya' },
      { section: 'The return', src: '/projects/kaliya-daman/stills/yashoda-looks-up.webp', caption: 'Yashoda' },
      { section: 'The return', src: '/projects/kaliya-daman/stills/krishna-returns.webp', caption: 'Krishna returns' },
      { section: 'The return', src: '/projects/kaliya-daman/stills/17-yashoda-embrace.webp', caption: 'Mother and son' },
      { section: 'The return', src: '/projects/kaliya-daman/stills/nanda-and-krishna.webp', caption: 'Nanda Baba and Krishna' },
      { section: 'The return', src: '/projects/kaliya-daman/stills/18-nanda.webp', caption: 'Nanda Baba' },
      { section: 'The return', src: '/projects/kaliya-daman/stills/19-friends-laugh.webp', caption: 'The cowherd friends' },
      { section: 'Ending', src: '/projects/kaliya-daman/stills/20-flute-at-sunset.webp', caption: 'Flute at sunset' },
      { section: 'Ending', src: '/projects/kaliya-daman/stills/21-silhouette.webp', caption: 'Silhouette' },
      { section: 'Ending', src: '/projects/kaliya-daman/stills/22-vrindavan-dusk.webp', caption: 'Vrindavan at dusk' },
    ],
    // Muted shots (2–4s, 720p), different from the stills. Also feed the random slideshow behind the title.
    clips: [
      { src: '/projects/kaliya-daman/clips/01-kaliya-coils.mp4', poster: '/projects/kaliya-daman/clips/01-kaliya-coils.webp', caption: 'Kaliya below the surface' },
      { src: '/projects/kaliya-daman/clips/02-monkey-eyes.mp4', poster: '/projects/kaliya-daman/clips/02-monkey-eyes.webp', caption: 'A watcher' },
      { src: '/projects/kaliya-daman/clips/03-cows-under-trees.mp4', poster: '/projects/kaliya-daman/clips/03-cows-under-trees.webp', caption: 'Cows under the trees' },
      { src: '/projects/kaliya-daman/clips/04-flute-hands.mp4', poster: '/projects/kaliya-daman/clips/04-flute-hands.webp', caption: 'The flute' },
      { src: '/projects/kaliya-daman/clips/05-krishna-flute.mp4', poster: '/projects/kaliya-daman/clips/05-krishna-flute.webp', caption: 'Krishna with the flute' },
      { src: '/projects/kaliya-daman/clips/06-yashoda-scolds.mp4', poster: '/projects/kaliya-daman/clips/06-yashoda-scolds.webp', caption: 'Yashoda' },
      { src: '/projects/kaliya-daman/clips/07-the-dive.mp4', poster: '/projects/kaliya-daman/clips/07-the-dive.webp', caption: 'The dive' },
      { src: '/projects/kaliya-daman/clips/08-jaws.mp4', poster: '/projects/kaliya-daman/clips/08-jaws.webp', caption: 'Kaliya attacks' },
      { src: '/projects/kaliya-daman/clips/09-into-the-coils.mp4', poster: '/projects/kaliya-daman/clips/09-into-the-coils.webp', caption: 'Into the coils' },
      { src: '/projects/kaliya-daman/clips/11-yashoda-looks-up.mp4', poster: '/projects/kaliya-daman/clips/11-yashoda-looks-up.webp', caption: 'Yashoda on the riverbank' },
      { src: '/projects/kaliya-daman/clips/12-friend-speaks.mp4', poster: '/projects/kaliya-daman/clips/12-friend-speaks.webp', caption: 'A friend' },
      { src: '/projects/kaliya-daman/clips/10-krishna-on-the-rock.mp4', poster: '/projects/kaliya-daman/clips/10-krishna-on-the-rock.webp', caption: 'Calm after the storm' },
      { src: '/projects/kaliya-daman/clips/13-cows-at-dusk.mp4', poster: '/projects/kaliya-daman/clips/13-cows-at-dusk.webp', caption: 'Cows at dusk' },
      { src: '/projects/kaliya-daman/clips/14-birds.mp4', poster: '/projects/kaliya-daman/clips/14-birds.webp', caption: 'Dusk' },
    ],
    heroSlideshow: true,
  },
  {
    slug: 'shiv-mahapuran',
    title: 'Shiv Mahapuran',
    group: 'Films & AR',
    category: 'AI Mythological Series',
    series: 'Shiv Mahapuran · Series',
    studio: 'Durlabh Darshan (TechXR Innovatives)',
    role: 'Visual Designer / Animator (intern)',
    rights:
      'Shiv Mahapuran was made by Durlabh Darshan (TechXR Innovatives). I worked on it during my internship at Durlabh Darshan as a visual designer and animator. The work, its characters and all footage shown here are the intellectual property of Durlabh Darshan (TechXR Innovatives) and are shown with credit, for portfolio purposes only.',
    description:
      'Episodes from the Shiv Mahapuran, retold as an AI-made mythological series at Durlabh Darshan (TechXR Innovatives), where I worked as a visual designer and animator.',
    // To fill in: scope, tools, stills and clips (sections stay hidden while empty)
    bullets: [],
    skills: [],
    thumbnail: '/projects/shiv-mahapuran/thumbnail.webp',
    stills: [],
    // Muted single-shot loops (≤3.5s, 1280px), cut from the masters. Also feed the random slideshow behind the title.
    clips: [
      { src: '/projects/shiv-mahapuran/clips/01-third-eye.mp4', poster: '/projects/shiv-mahapuran/clips/01-third-eye.webp', caption: 'The third eye opens' },
      { src: '/projects/shiv-mahapuran/clips/02-fire-beam.mp4', poster: '/projects/shiv-mahapuran/clips/02-fire-beam.webp', caption: 'Fire across the snow' },
      { src: '/projects/shiv-mahapuran/clips/03-virabhadra.mp4', poster: '/projects/shiv-mahapuran/clips/03-virabhadra.webp', caption: 'Virabhadra' },
      { src: '/projects/shiv-mahapuran/clips/04-gana-army.mp4', poster: '/projects/shiv-mahapuran/clips/04-gana-army.webp', caption: 'The gana army' },
      { src: '/projects/shiv-mahapuran/clips/05-sati-fire.mp4', poster: '/projects/shiv-mahapuran/clips/05-sati-fire.webp', caption: 'Sati’s fire' },
      { src: '/projects/shiv-mahapuran/clips/06-cosmos.mp4', poster: '/projects/shiv-mahapuran/clips/06-cosmos.webp', caption: 'Through the cosmos' },
      { src: '/projects/shiv-mahapuran/clips/07-snow-ridge.mp4', poster: '/projects/shiv-mahapuran/clips/07-snow-ridge.webp', caption: 'The walk through the snow' },
      { src: '/projects/shiv-mahapuran/clips/08-bhairav-light.mp4', poster: '/projects/shiv-mahapuran/clips/08-bhairav-light.webp', caption: 'Shiv as light' },
      { src: '/projects/shiv-mahapuran/clips/09-bhairav.mp4', poster: '/projects/shiv-mahapuran/clips/09-bhairav.webp', caption: 'Bhairav' },
      { src: '/projects/shiv-mahapuran/clips/10-frozen-shiv.mp4', poster: '/projects/shiv-mahapuran/clips/10-frozen-shiv.webp', caption: 'Frozen Kailash' },
      { src: '/projects/shiv-mahapuran/clips/11-gulal.mp4', poster: '/projects/shiv-mahapuran/clips/11-gulal.webp', caption: 'The ganas arrive' },
      { src: '/projects/shiv-mahapuran/clips/12-lotus.mp4', poster: '/projects/shiv-mahapuran/clips/12-lotus.webp', caption: 'The lotus birth' },
      { src: '/projects/shiv-mahapuran/clips/13-light-streams.mp4', poster: '/projects/shiv-mahapuran/clips/13-light-streams.webp', caption: 'The tej' },
      { src: '/projects/shiv-mahapuran/clips/14-glowing-face.mp4', poster: '/projects/shiv-mahapuran/clips/14-glowing-face.webp', caption: 'The gods’ council' },
    ],
    heroSlideshow: true,
    // Key scenes with sound, most intense first. Each video loads only when played.
    scenes: [
      {
        title: 'The third eye opens',
        context:
          'Sent to break Shiv’s meditation, Kamdev looses his arrow. The cuts grow faster and faster, the third eye opens as a slit across the three lines of ash, and a beam of fire turns Kama to ash. The narration falls away and the score carries the moment into long, quiet holds on Rati’s grief.',
        src: '/projects/shiv-mahapuran/scenes/kamdev-burned.mp4',
        poster: '/projects/shiv-mahapuran/scenes/kamdev-burned.webp',
        duration: '1:35',
      },
      {
        title: 'Shiv’s wrath and the birth of Virabhadra',
        context:
          'Word of Sati’s death reaches Kailash. Shiv’s rage is built in fragments before the wide shot, cold blue Kailash cut against Daksha’s amber hall with a white flash between them, until Virabhadra rises and leads the ganas into battle, shown only in silhouette.',
        src: '/projects/shiv-mahapuran/scenes/virabhadra.mp4',
        poster: '/projects/shiv-mahapuran/scenes/virabhadra.webp',
        duration: '1:25',
      },
      {
        title: 'Sati’s confrontation and self-immolation',
        context:
          'At her father’s yagya, Sati confronts Daksha for insulting Shiv in front of the whole assembly. When he refuses to yield, she gives herself to the fire, told through her feet, hands and face rather than spectacle, and cut against Shiv sensing it from afar.',
        src: '/projects/shiv-mahapuran/scenes/sati-immolation.mp4',
        poster: '/projects/shiv-mahapuran/scenes/sati-immolation.webp',
        duration: '0:54',
      },
      {
        title: 'Bhairav’s entrance and Brahma’s punishment',
        context:
          'At the dawn of creation, Brahma’s pride goes too far. Shiv appears only as light, voice and silhouette, and Bhairav’s entrance is built piece by piece before he takes Brahma’s fifth head, without any gore.',
        src: '/projects/shiv-mahapuran/scenes/bhairav.mp4',
        poster: '/projects/shiv-mahapuran/scenes/bhairav.webp',
        duration: '0:32',
      },
      {
        title: 'Tarakasur’s war and the gods’ council',
        context:
          'Tarakasur, who can only be killed by a son of Shiv, wages war on the heavens. The defeated gods gather in council, each with one clear line, and the tej is shown as pure light before the episode ends on a curse.',
        src: '/projects/shiv-mahapuran/scenes/tarakasur.mp4',
        poster: '/projects/shiv-mahapuran/scenes/tarakasur.webp',
        duration: '1:13',
      },
      {
        title: 'Shiv carries Sati’s body',
        context:
          'Grief told without words. Shiv touches Sati’s forehead, lifts her body and walks through snow, desert and the cosmos. Her body dividing across the land is shown only as light and fireballs.',
        src: '/projects/shiv-mahapuran/scenes/sati-body.mp4',
        poster: '/projects/shiv-mahapuran/scenes/sati-body.webp',
        duration: '1:12',
      },
      {
        title: 'The ganas reach Himavan’s capital',
        context:
          'Shiv’s wedding procession arrives: crowds of ash-smeared ganas with damrus and clouds of gulal pour into the city, and Queen Mena’s welcome slowly turns to fear.',
        src: '/projects/shiv-mahapuran/scenes/baraat-arrives.mp4',
        poster: '/projects/shiv-mahapuran/scenes/baraat-arrives.webp',
        duration: '1:16',
      },
      {
        title: 'Shiv’s baraat and Mena faints',
        context:
          'The baraat at full scale, seen from above: ganas, snakes and skeletons, true to the Purana. Mena sees the groom for the first time, and her faint plays out step by step: the shock, her blurring view, the fall.',
        src: '/projects/shiv-mahapuran/scenes/mena-faints.mp4',
        poster: '/projects/shiv-mahapuran/scenes/mena-faints.webp',
        duration: '0:49',
      },
      {
        title: 'The tej’s journey to the lotus birth',
        context:
          'Shiv’s tej passes from hand to hand on its way to becoming Kartikeya, one line of narration matched to each image. The conception is shown only as light, and the scene closes on a slow push-in on the lotus.',
        src: '/projects/shiv-mahapuran/scenes/kartikeya-lotus.mp4',
        poster: '/projects/shiv-mahapuran/scenes/kartikeya-lotus.webp',
        duration: '1:00',
      },
      {
        title: 'The debate over Parvati’s future',
        context:
          'Narad reads young Parvati’s future, and her family argues over what it means for her marriage. A dialogue scene built on single shots and a reaction between every line.',
        src: '/projects/shiv-mahapuran/scenes/narad-debate.mp4',
        poster: '/projects/shiv-mahapuran/scenes/narad-debate.webp',
        duration: '1:10',
      },
      {
        title: 'Frozen Kailash, then Parvati’s birth',
        context:
          'After Sati, the world goes silent. Frost creeps over Shiv in meditation and his damru freezes. Then, far away, new life: Mena’s tear, Himavan’s smile and the first smile of the baby Parvati.',
        src: '/projects/shiv-mahapuran/scenes/frozen-kailash.mp4',
        poster: '/projects/shiv-mahapuran/scenes/frozen-kailash.webp',
        duration: '2:44',
      },
      {
        title: 'Vishnu dresses Shiv',
        context:
          'On the night of the wedding, Vishnu helps Shiv get ready. Small, intimate close-ups of hands and details: proof that a quiet scene can stay with you as long as the spectacle.',
        src: '/projects/shiv-mahapuran/scenes/vishnu-dresses.mp4',
        poster: '/projects/shiv-mahapuran/scenes/vishnu-dresses.webp',
        duration: '0:21',
      },
    ],
  },
  {
    slug: 'ramayan',
    title: 'Ramayan',
    group: 'Films & AR',
    category: 'AI Mythological Series',
    studio: 'Durlabh Darshan (TechXR Innovatives)',
    role: 'Visual Designer / Animator (intern)',
    rights:
      'Ramayan was made by Durlabh Darshan (TechXR Innovatives). I worked on it during my internship at Durlabh Darshan as a visual designer and animator. The work, its characters and all footage shown here are the intellectual property of Durlabh Darshan (TechXR Innovatives) and are shown with credit, for portfolio purposes only.',
    description:
      'Episodes 41, 42 and 45 from the Uttar Kand of the Ramayan, an AI-made mythological series at Durlabh Darshan (TechXR Innovatives), where I worked as a visual designer and animator. Built around big, beautiful scenes: gods in the clouds, a city of lamps, the earth opening in gold.',
    bullets: [],
    skills: [],
    thumbnail: '/projects/ramayan/thumbnail.webp',
    stills: [],
    // Muted single-shot loops (≤3.5s, 1280px) from episodes 41–45 (43 and 44 used for shots only). Also feed the slideshow behind the title.
    clips: [
      { src: '/projects/ramayan/clips/01-pushpak-clouds.mp4', poster: '/projects/ramayan/clips/01-pushpak-clouds.webp', caption: 'The Pushpak Viman' },
      { src: '/projects/ramayan/clips/02-river-dawn.mp4', poster: '/projects/ramayan/clips/02-river-dawn.webp', caption: 'Ram and Sita fly home' },
      { src: '/projects/ramayan/clips/03-gods-in-clouds.mp4', poster: '/projects/ramayan/clips/03-gods-in-clouds.webp', caption: 'Brothers reunited' },
      { src: '/projects/ramayan/clips/04-ayodhya-above.mp4', poster: '/projects/ramayan/clips/04-ayodhya-above.webp', caption: 'Rangoli for the return' },
      { src: '/projects/ramayan/clips/05-golden-light.mp4', poster: '/projects/ramayan/clips/05-golden-light.webp', caption: 'Gold light' },
      { src: '/projects/ramayan/clips/06-heart.mp4', poster: '/projects/ramayan/clips/06-heart.webp', caption: 'Ram and Sita in Hanuman’s heart' },
      { src: '/projects/ramayan/clips/07-arrow.mp4', poster: '/projects/ramayan/clips/07-arrow.webp', caption: 'Lav and Kush, young' },
      { src: '/projects/ramayan/clips/08-young-archer.mp4', poster: '/projects/ramayan/clips/08-young-archer.webp', caption: 'A young archer' },
      { src: '/projects/ramayan/clips/09-yagna.mp4', poster: '/projects/ramayan/clips/09-yagna.webp', caption: 'The Ashwamedha yagna' },
      { src: '/projects/ramayan/clips/10-offering.mp4', poster: '/projects/ramayan/clips/10-offering.webp', caption: 'The offering' },
      { src: '/projects/ramayan/clips/11-horse-light.mp4', poster: '/projects/ramayan/clips/11-horse-light.webp', caption: 'The yagna horse' },
      { src: '/projects/ramayan/clips/12-twin-bows.mp4', poster: '/projects/ramayan/clips/12-twin-bows.webp', caption: 'Ram takes up the bow' },
      { src: '/projects/ramayan/clips/13-the-bow.mp4', poster: '/projects/ramayan/clips/13-the-bow.webp', caption: 'Sita at court' },
      { src: '/projects/ramayan/clips/14-palace-dusk.mp4', poster: '/projects/ramayan/clips/14-palace-dusk.webp', caption: 'The palace at dusk' },
      { src: '/projects/ramayan/clips/15-moonlit-court.mp4', poster: '/projects/ramayan/clips/15-moonlit-court.webp', caption: 'Moonlit courtyard' },
      { src: '/projects/ramayan/clips/16-earth-cracks.mp4', poster: '/projects/ramayan/clips/16-earth-cracks.webp', caption: 'The earth opens' },
      { src: '/projects/ramayan/clips/17-ghats.mp4', poster: '/projects/ramayan/clips/17-ghats.webp', caption: 'Ram, the last morning' },
      { src: '/projects/ramayan/clips/18-into-saryu.mp4', poster: '/projects/ramayan/clips/18-into-saryu.webp', caption: 'Into the Saryu' },
      { src: '/projects/ramayan/clips/19-sunset-saryu.mp4', poster: '/projects/ramayan/clips/19-sunset-saryu.webp', caption: 'Sunrise over the Saryu' },
    ],
    heroSlideshow: true,
    series: 'Ramayan · Uttar Kand',
    episodes: [
      {
        number: '41',
        title: 'The return and the coronation',
        synopsis:
          'The exile ends. Ram, Sita and Lakshman fly home on the Pushpak Viman, Bharat gives back the sandals he ruled by, and Ayodhya crowns its king. The episode closes on Hanuman, who would rather keep Ram in his heart than any jewel.',
        scenes: [
          {
            title: 'The Pushpak Viman',
            context:
              'A golden swan-shaped chariot crosses a sea of clouds at dawn and comes down over forests, rivers and waking villages on the way home.',
            src: '/projects/ramayan/scenes/41-pushpak.mp4',
            poster: '/projects/ramayan/scenes/41-pushpak.webp',
            duration: '0:48',
          },
          {
            title: 'Bharat returns the sandals',
            context:
              "At Nandigram, Bharat runs to meet his brother and places the sandals he kept on the throne for fourteen years back at Ram's feet.",
            src: '/projects/ramayan/scenes/41-sandals.mp4',
            poster: '/projects/ramayan/scenes/41-sandals.webp',
            duration: '0:30',
          },
          {
            title: 'The coronation',
            context:
              'Ayodhya from above, feet on a carpet of petals, sacred water and a single tear, then lamps lit through the streets as Vashishtha crowns Ram.',
            src: '/projects/ramayan/scenes/41-coronation.mp4',
            poster: '/projects/ramayan/scenes/41-coronation.webp',
            duration: '1:26',
          },
          {
            title: 'Hanuman’s heart',
            context:
              'Sita gifts Hanuman a pearl necklace and he breaks the pearls one by one, looking for Ram inside. When the court laughs, he opens his chest and shows Ram and Sita in his heart, in a burst of gold light.',
            src: '/projects/ramayan/scenes/41-hanuman-heart.mp4',
            poster: '/projects/ramayan/scenes/41-hanuman-heart.webp',
            duration: '2:28',
          },
        ],
      },
      {
        number: '42',
        title: 'Sita’s exile and the story of Lav-Kush',
        original: 'सीता त्याग और लव-कुश की कथा',
        synopsis:
          "Gossip in the streets of Ayodhya reaches the palace, and Ram makes the hardest choice of his reign. Sita finds shelter in Valmiki's ashram, where her twin sons grow up in the forest and learn to sing their father's story.",
        scenes: [
          {
            title: 'The last conversation',
            context:
              'In a sunlit palace hall, Sita and Ram speak for the last time before the exile, framed in close, warm light.',
            src: '/projects/ramayan/scenes/42-last-conversation.mp4',
            poster: '/projects/ramayan/scenes/42-last-conversation.webp',
            duration: '1:31',
          },
          {
            title: 'Alone in the temple',
            context:
              'Sita, alone with her thoughts under the temple lamps, before she leaves the palace.',
            src: '/projects/ramayan/scenes/42-alone.mp4',
            poster: '/projects/ramayan/scenes/42-alone.webp',
            duration: '0:41',
          },
          {
            title: 'Lav and Kush',
            context:
              "Valmiki's ashram: the twins are born, learn the bow in the forest and, years later, carry the Ramayan into Ayodhya on their veenas.",
            src: '/projects/ramayan/scenes/42-lav-kush.mp4',
            poster: '/projects/ramayan/scenes/42-lav-kush.webp',
            duration: '2:04',
          },
        ],
      },
      {
        number: '45',
        title: 'Sita returns to the earth',
        original: 'सीता का पृथ्वी में समा जाना',
        synopsis:
          'The last chapter. Sita asks the earth that bore her to take her back, and the ground opens in gold. With her gone, Ram walks into the Saryu at dawn while Ayodhya and Hanuman watch from the ghats.',
        scenes: [
          {
            title: 'A night of grief',
            context:
              'Moonlight over the palace. Kaushalya weeps in a lamp-lit courtyard as Ram stands before her.',
            src: '/projects/ramayan/scenes/45-night.mp4',
            poster: '/projects/ramayan/scenes/45-night.webp',
            duration: '0:57',
          },
          {
            title: 'The earth opens',
            context:
              'Before the whole court, Sita calls on Mother Earth. Gold veins run across the marble floor, light breaks through, and she sinks into it.',
            src: '/projects/ramayan/scenes/45-earth-opens.mp4',
            poster: '/projects/ramayan/scenes/45-earth-opens.webp',
            duration: '1:26',
          },
          {
            title: 'Into the Saryu',
            context:
              'Ram looks over the river from the palace, walks down to the ghats past his people and steps into the water until only the sunrise is left.',
            src: '/projects/ramayan/scenes/45-saryu.mp4',
            poster: '/projects/ramayan/scenes/45-saryu.webp',
            duration: '1:47',
          },
        ],
      },
    ],
  },
  {
    slug: 'hanuman-chalisa-ar-book',
    title: 'Hanuman Chalisa',
    group: 'Films & AR',
    category: 'AR Book',
    series: 'Hanuman Chalisa · AR Book',
    studio: 'Shubh Darshan (TechXR Innovatives)',
    role: 'Visual Designer / Animator (intern)',
    rights:
      'Hanuman Chalisa was made by Shubh Darshan (TechXR Innovatives). I worked on it during my internship at Durlabh Darshan as a visual designer and animator. The work, its characters and all footage shown here are the intellectual property of Shubh Darshan (TechXR Innovatives) and are shown with credit, for portfolio purposes only.',
    description:
      'An augmented-reality book of the Hanuman Chalisa, made for Shubh Darshan (TechXR Innovatives). I worked on it as a visual designer and animator during my internship at Durlabh Darshan.',
    // To fill in: scope, tools, stills and clips (sections stay hidden while empty)
    bullets: [],
    skills: [],
    thumbnail: '',
    stills: [],
    clips: [],
  },
  {
    slug: 'stripe-concept-explainer',
    brand: 'stripe',
    title: 'Stripe',
    group: 'Motion',
    category: 'SaaS Animation',
    note: 'Unofficial concept, not affiliated with Stripe',
    description:
      "A 20-second concept animation that moves from a live GDP counter and headline through animated Checkout, Billing and fraud-prevention UI scenes on a gradient backdrop, ending on the wordmark.",
    bullets: [],
    skills: ['DaVinci Resolve Studio', 'Fusion'],
    rights:
      "Unofficial concept work, not affiliated with or endorsed by Stripe. Stripe's name and marks belong to Stripe; the logo in the film is a hand-built stand-in and the brand fonts are substituted.",
    thumbnail: '/projects/stripe-concept-explainer/research/thumbnail.webp',
    film: {
      "src": "/projects/stripe-concept-explainer/film.mp4",
      "poster": "/projects/stripe-concept-explainer/film-poster.webp",
      "duration": "0:20",
      "aspect": "16/9"
    },
    stills: [
      {
        "src": "/projects/stripe-concept-explainer/stills/01-gdp-counter.webp",
        "caption": "Opening counter: a live-ticking “Global GDP running on Stripe” percentage"
      },
      {
        "src": "/projects/stripe-concept-explainer/stills/02-headline.webp",
        "caption": "Headline: “Financial infrastructure to grow your revenue.”"
      },
      {
        "src": "/projects/stripe-concept-explainer/stills/03-product-overview.webp",
        "caption": "“Flexible solutions for every business model” with three product panels"
      },
      {
        "src": "/projects/stripe-concept-explainer/stills/04-checkout.webp",
        "caption": "Checkout scene: browser checkout form beside a card terminal"
      },
      {
        "src": "/projects/stripe-concept-explainer/stills/05-billing.webp",
        "caption": "Billing scene: plan usage meter and token usage chart"
      },
      {
        "src": "/projects/stripe-concept-explainer/stills/06-fraud.webp",
        "caption": "Fraud scene: cardholder form with a payment risk analysis panel"
      },
      {
        "src": "/projects/stripe-concept-explainer/stills/07-logo.webp",
        "caption": "End card: wordmark with a “Get started” button"
      }
    ],
    clips: [
      {
        "src": "/projects/stripe-concept-explainer/clips/checkout.mp4",
        "poster": "/projects/stripe-concept-explainer/clips/checkout.webp",
        "caption": "Terminal amount and currency change as the checkout form fills in"
      },
      {
        "src": "/projects/stripe-concept-explainer/clips/billing.mp4",
        "poster": "/projects/stripe-concept-explainer/clips/billing.webp",
        "caption": "Usage meter fills while the token counter and bar chart grow"
      },
      {
        "src": "/projects/stripe-concept-explainer/clips/fraud.mp4",
        "poster": "/projects/stripe-concept-explainer/clips/fraud.webp",
        "caption": "Card number entry triggers a payment analysis panel"
      },
      {
        "src": "/projects/stripe-concept-explainer/clips/logo.mp4",
        "poster": "/projects/stripe-concept-explainer/clips/logo.webp",
        "caption": "Wordmark settles and the “Get started” button appears"
      }
    ],
    research: {
      "summary": "An unofficial 20-second feature explainer concept: a hook, a product overview, three feature beats (Checkout, Billing, Radar) and a logo end card. Brand facts and all on-screen copy came only from Stripe's public site and docs, and everything was rebuilt in DaVinci Resolve Fusion from shapes, text and gradients, with no downloaded footage or artwork. The look follows Stripe's current site: a white stage, light-weight headlines, violet accents and the flowing diagonal orange-pink-violet wave.",
      "references": [
        "Stripe.com current homepage system: palette tokens, light headlines and the diagonal wave",
        "Mesh gradient animation web concept (Kanan Patel, Dribbble): corner-anchored gradient fading to white",
        "SaaS Motion Essentials (Manoj, Dribbble): a chart that builds itself inside a card",
        "Animated payments bento (Robin Holesinsky, Dribbble): price and currency rolls",
        "AI Payments bento grid (Glow agency, Dribbble): push-in onto a bento grid",
        "Logo animation for Zidy (MATEEFFECTS, Dribbble): UI shapes resolving into the logo"
      ],
      "palette": [
        {
          "name": "Brand violet",
          "hex": "#533AFD",
          "role": "Selected tab, brand tile, Get started button"
        },
        {
          "name": "Heading ink",
          "hex": "#061B31",
          "role": "Headlines and UI text"
        },
        {
          "name": "Slate",
          "hex": "#0A2540",
          "role": "Wordmark stand-in"
        },
        {
          "name": "Brand 400",
          "hex": "#7F7DFC",
          "role": "Usage chart bars in the Billing beat"
        },
        {
          "name": "Hairline",
          "hex": "#E5EDF5",
          "role": "Card borders, dividers, skeleton bars"
        },
        {
          "name": "Wave violet",
          "hex": "#8C64F2",
          "role": "Cool edge of the diagonal wave band"
        },
        {
          "name": "Wave pink",
          "hex": "#ED6DCB",
          "role": "Middle of the wave band; usage-meter gradient"
        },
        {
          "name": "Wave orange",
          "hex": "#FF990E",
          "role": "Warm edge of the wave band"
        }
      ],
      "type": [
        {
          "family": "Segoe UI",
          "stands_in_for": "Söhne",
          "use": "Headlines and big numbers in Light; UI labels, tabs and buttons in Regular and Semibold"
        },
        {
          "family": "Segoe UI Bold",
          "stands_in_for": "the wordmark (placeholder only, not the official mark)",
          "use": "End-card wordmark stand-in"
        }
      ],
      "elements": [
        {
          "name": "Gradient wave band",
          "note": "A diagonal violet-pink-orange band built from blurred, drifting colour blobs; it floods the frame at the start and before the logo, then pulls back to a corner wedge.",
          "src": "/projects/stripe-concept-explainer/research/elements/01-gradient-wave.webp"
        },
        {
          "name": "Checkout form",
          "note": "Browser-window checkout rebuilt from shapes and text with illustrative test data; store names and prices roll between locales.",
          "src": "/projects/stripe-concept-explainer/research/elements/02-checkout-form.webp"
        },
        {
          "name": "Card reader",
          "note": "Dark terminal-style reader in front of the checkout window; its amount rolls between currencies to show in-person payments.",
          "src": "/projects/stripe-concept-explainer/research/elements/03-terminal-reader.webp"
        },
        {
          "name": "Usage meter",
          "note": "Plan billing card; the meter fills with an ease-out curve in a violet-to-pink-to-yellow gradient above a token counter and bar chart.",
          "src": "/projects/stripe-concept-explainer/research/elements/04-usage-meter.webp"
        },
        {
          "name": "Risk panel",
          "note": "Cardholder form plus a payment-analysis card; the risk bar scans to 100% and risk badges pop in, then the wave floods over it.",
          "src": "/projects/stripe-concept-explainer/research/elements/05-risk-panel.webp"
        },
        {
          "name": "Logo lockup",
          "note": "Brand tile rebuilt from the published symbol geometry, with a placeholder wordmark sliding out from behind it, then a Get started button.",
          "src": "/projects/stripe-concept-explainer/research/elements/06-logo-lockup.webp"
        }
      ],
      "motion": [
        "Seven beats over 600 frames; each feature beat runs about 3.3 s, with reading time checked at 3 words per second.",
        "Ease-out entrances, 3-4 frame staggers and no bounce throughout; number rolls (GDP counter, prices, token count) carry much of the motion.",
        "The wave band links the film: it recedes to open it and sweeps across the frame into the logo end card.",
        "Original synth score at 144 BPM in A major; every cut from 7 s on lands on a downbeat, with UI ticks timed to the counters and cards."
      ]
    },
    heroSlideshow: true,
  },
  {
    slug: 'linear-concept-teaser',
    brand: 'linear',
    title: 'Linear',
    group: 'Motion',
    category: 'SaaS Animation',
    note: 'Unofficial concept, not affiliated with Linear',
    description:
      "A 20-second dark concept teaser that moves from a headline over a glowing horizon into animated product UI (a self-filling triage board, an agent taking an issue to a draft PR, and a code diff) before ending on the Linear wordmark.",
    bullets: [],
    skills: ['DaVinci Resolve Studio', 'Fusion'],
    rights:
      "Unofficial concept work, not affiliated with or endorsed by Linear. Linear's name and marks belong to Linear; the logo in the film is a hand-built stand-in and the brand fonts are substituted.",
    thumbnail: '/projects/linear-concept-teaser/research/thumbnail.webp',
    film: {
      "src": "/projects/linear-concept-teaser/film.mp4",
      "poster": "/projects/linear-concept-teaser/film-poster.webp",
      "duration": "0:20",
      "aspect": "16/9"
    },
    stills: [
      {
        "src": "/projects/linear-concept-teaser/stills/01-headline.webp",
        "caption": "Opening line: “The product development system for teams and agents”"
      },
      {
        "src": "/projects/linear-concept-teaser/stills/02-app-reveal.webp",
        "caption": "The app window rises into frame with a soft violet glow"
      },
      {
        "src": "/projects/linear-concept-teaser/stills/03-board.webp",
        "caption": "Issue board with sidebar and status columns"
      },
      {
        "src": "/projects/linear-concept-teaser/stills/04-triage.webp",
        "caption": "“Triage runs itself.” A prompt creates and assigns issues"
      },
      {
        "src": "/projects/linear-concept-teaser/stills/05-assign.webp",
        "caption": "“Assign your issues to Linear”: the agent replies with a draft PR"
      },
      {
        "src": "/projects/linear-concept-teaser/stills/06-diff.webp",
        "caption": "“Experience the diff”: code diff view with a Submit review button"
      },
      {
        "src": "/projects/linear-concept-teaser/stills/07-logo.webp",
        "caption": "End card: wordmark and “Built for the future. Available today.”"
      }
    ],
    clips: [
      {
        "src": "/projects/linear-concept-teaser/clips/headline.mp4",
        "poster": "/projects/linear-concept-teaser/clips/headline.webp",
        "caption": "Headline types on above a glowing horizon"
      },
      {
        "src": "/projects/linear-concept-teaser/clips/triage.mp4",
        "poster": "/projects/linear-concept-teaser/clips/triage.webp",
        "caption": "New issues fill the board from a prompt"
      },
      {
        "src": "/projects/linear-concept-teaser/clips/assign.mp4",
        "poster": "/projects/linear-concept-teaser/clips/assign.webp",
        "caption": "The agent picks up an issue and reports a draft PR"
      },
      {
        "src": "/projects/linear-concept-teaser/clips/diff.mp4",
        "poster": "/projects/linear-concept-teaser/clips/diff.webp",
        "caption": "Tilted diff panel as the cursor reaches Submit review"
      }
    ],
    research: {
      "summary": "An unofficial 20-second launch-teaser concept built from Linear's public website, brand page and launch films; colours, type sizes and on-screen copy were measured from linear.app. The film is dark-first: a near-black field, cool grey type, hairline borders and one indigo accent, with a horizon rim light, the app window rising over it, three feature beats (Triage, Agent, Diffs) and a wordmark card. Every element was rebuilt in DaVinci Resolve Fusion from shapes, text and glows; no footage or third-party logos were used.",
      "references": [
        "Lumora AI Workspace launch film (Behance): horizon rim light with the app rising behind it",
        "Swan Design Agency analytics UI motion (Dribbble): empty shell first, then staggered content fill",
        "Orbi landing page by Outcrowd (Dribbble): backlit glow plate behind the hero window",
        "Linear's own 'Loops in Linear' launch film: calm pacing, slow drift, monochrome field",
        "linear.app site CSS: colour tokens, type scale and the agent 'Working…' shimmer"
      ],
      "palette": [
        {
          "name": "Background",
          "hex": "#08090A",
          "role": "Main dark field behind every beat"
        },
        {
          "name": "Deepest black",
          "hex": "#010102",
          "role": "Hook and end-card field"
        },
        {
          "name": "Brand indigo",
          "hex": "#5E6AD2",
          "role": "Glows, backlight, Done status, Submit review pill"
        },
        {
          "name": "Horizon rim",
          "hex": "#AEB4E8",
          "role": "The planet-limb rim light in the hook and reveal"
        },
        {
          "name": "Text primary",
          "hex": "#F7F8F8",
          "role": "Headlines and the end-card wordmark"
        },
        {
          "name": "Text tertiary",
          "hex": "#8A8F98",
          "role": "UI meta text and body copy"
        },
        {
          "name": "Diff added",
          "hex": "#369347",
          "role": "Added lines in the diff beat"
        },
        {
          "name": "Diff removed",
          "hex": "#BF4044",
          "role": "Removed lines in the diff beat"
        }
      ],
      "type": [
        {
          "family": "Segoe UI",
          "stands_in_for": "Inter",
          "use": "Headlines, UI titles and wordmark in Semibold; body, UI text and tagline in Regular"
        },
        {
          "family": "Cascadia Mono",
          "stands_in_for": "Berkeley Mono",
          "use": "Issue IDs and code/branch text"
        }
      ],
      "elements": [
        {
          "name": "App window shell",
          "note": "Sidebar plus kanban board rebuilt to the site's measured spacing, rising over the horizon on an indigo backlight plate.",
          "src": "/projects/linear-concept-teaser/research/elements/01-app-window.webp"
        },
        {
          "name": "Triage thread and issue cards",
          "note": "A thread prompt creates issues; cards with coloured label pills drop into the board on a 3-frame stagger.",
          "src": "/projects/linear-concept-teaser/research/elements/02-triage-board.webp"
        },
        {
          "name": "Agent chat panel",
          "note": "Floating agent window: the request bubble arrives, then a 'Draft PR awaiting your review' result card lands.",
          "src": "/projects/linear-concept-teaser/research/elements/03-agent-panel.webp"
        },
        {
          "name": "Diff review card",
          "note": "Tilted diff panel with +34/−18 counts, red and green line bands, and a cursor clicking the indigo Submit review pill.",
          "src": "/projects/linear-concept-teaser/research/elements/04-diff-review.webp"
        },
        {
          "name": "Wordmark stand-in",
          "note": "Spec stand-in only: a disc with three cut-outs and the name set in Segoe UI Semibold, with the tagline brightening underneath.",
          "src": "/projects/linear-concept-teaser/research/elements/05-wordmark-standin.webp"
        },
        {
          "name": "Horizon glow",
          "note": "A planet-limb ellipse with a soft rim glow and indigo bloom; a point of light draws the arc in the hook.",
          "src": "/projects/linear-concept-teaser/research/elements/06-horizon-glow.webp"
        }
      ],
      "motion": [
        "Seven beats over 600 frames: a 1.5 s hook, then beats of about 3 s each, every cut on a musical downbeat.",
        "Only three transition kinds: a continuous horizon, push-throughs into a card between feature beats, and a defocus into the end card.",
        "Every move uses an expo-out glide with no overshoot; entrances scale from 0.96 to 1 with a fade, and list items stagger by 3 to 4 frames.",
        "Original synth score: 80 BPM, 4/4, D minor, one bar per shot; a glass-bell motif rises with the window and a low swell builds into the logo hit."
      ]
    },
    heroSlideshow: true,
  },
  {
    slug: 'notion-concept-social',
    brand: 'notion',
    title: 'Notion',
    group: 'Motion',
    category: 'SaaS Animation',
    note: 'Unofficial concept, not affiliated with Notion',
    description:
      "A 15-second vertical spec animation in black and gold that moves through kinetic headlines, a workspace sidebar, an agent chat working on a task request and a cost line, then ends on the Notion wordmark.",
    bullets: [],
    skills: ['DaVinci Resolve Studio', 'Fusion'],
    rights:
      "Unofficial concept work, not affiliated with or endorsed by Notion. Notion's name and marks belong to Notion; the logo in the film is a hand-built stand-in and the brand fonts are substituted.",
    thumbnail: '/projects/notion-concept-social/research/thumbnail.webp',
    film: {
      "src": "/projects/notion-concept-social/film.mp4",
      "poster": "/projects/notion-concept-social/film-poster.webp",
      "duration": "0:15",
      "aspect": "9/16"
    },
    stills: [
      {
        "src": "/projects/notion-concept-social/stills/01-shared-brain.webp",
        "caption": "Opening line: “A shared brain for your team and agents”, with gold agent icons"
      },
      {
        "src": "/projects/notion-concept-social/stills/02-context.webp",
        "caption": "“All your context, in one place” over a dark workspace sidebar"
      },
      {
        "src": "/projects/notion-concept-social/stills/03-agent-prompt.webp",
        "caption": "A task prompt being typed into the agent chat box"
      },
      {
        "src": "/projects/notion-concept-social/stills/04-agent-working.webp",
        "caption": "The agent works through steps on the migration request"
      },
      {
        "src": "/projects/notion-concept-social/stills/05-lower-cost.webp",
        "caption": "“Auto” badge with the line “Frontier quality at 90% lower cost”"
      },
      {
        "src": "/projects/notion-concept-social/stills/06-logo.webp",
        "caption": "Closing Notion wordmark with a warm gold glow"
      }
    ],
    clips: [
      {
        "src": "/projects/notion-concept-social/clips/brain.mp4",
        "poster": "/projects/notion-concept-social/clips/brain.webp",
        "caption": "Kinetic headline types in and “agents” gets a gold highlight"
      },
      {
        "src": "/projects/notion-concept-social/clips/context.mp4",
        "poster": "/projects/notion-concept-social/clips/context.webp",
        "caption": "Headline types in as the workspace sidebar fills in"
      },
      {
        "src": "/projects/notion-concept-social/clips/agent.mp4",
        "poster": "/projects/notion-concept-social/clips/agent.webp",
        "caption": "A prompt is typed and sent, then the agent's step list appears"
      }
    ],
    research: {
      "summary": "An unofficial 15-second vertical social cut for Notion's AI agent features: a hook, a product reveal, two feature beats and a logo end card. All on-screen copy and UI layouts come from Notion's own public sources, rebuilt from shapes and text in Fusion with no downloaded assets. Mid-production the colour theme moved on purpose from Notion's real black-and-white palette to a dark black-and-gold look; copy, timings and cuts stayed the same.",
      "references": [
        "Notion's own launch film (composer, agent step list, Auto model reel, logo end card)",
        "notion.com hero app mock and design tokens (sidebar, window, type sizes)",
        "Extra Mail feature video by Abron Studio (word-flash hook, logo end card)",
        "Airtable rebranding motion by Please Call Me Champ (block grows into card, highlight block, bar-stack wipe)",
        "Paper Rich Text launch via recent.design (typed line with caret)",
        "DataPulse vertical explainer by FrameRelay Studio (9:16 layout for UI beats)"
      ],
      "palette": [
        {
          "name": "Field black",
          "hex": "#0B0B0C",
          "role": "Background for the whole film, with a radial vignette"
        },
        {
          "name": "Panel",
          "hex": "#151517",
          "role": "App window, agent composer, chat panel and Auto pill"
        },
        {
          "name": "Sidebar",
          "hex": "#111113",
          "role": "Workspace sidebar"
        },
        {
          "name": "Gold",
          "hex": "#D4AF37",
          "role": "Panel borders, send button, step bullets, click ripple"
        },
        {
          "name": "Metallic gold",
          "hex": "#E9C46A",
          "role": "Highlight bar, Auto ring, underline, end-card light sweep"
        },
        {
          "name": "Champagne",
          "hex": "#E9D8A6",
          "role": "Secondary gold accent on database icons"
        },
        {
          "name": "Ivory",
          "hex": "#F3EDE2",
          "role": "Headlines, prompt text, wordmark"
        },
        {
          "name": "Warm grey",
          "hex": "#A9A39A",
          "role": "Secondary UI text such as the Auto label and step lines"
        }
      ],
      "type": [
        {
          "family": "Segoe UI",
          "stands_in_for": "Die Grotesk (marketing headlines) and NotionInter (app UI)",
          "use": "Headlines in Semibold; app UI, sidebar, composer, step list and wordmark stand-in"
        },
        {
          "family": "Georgia",
          "stands_in_for": "The N glyph in the cube logo",
          "use": "Logo stand-in (Bold)"
        },
        {
          "family": "Cascadia Mono",
          "stands_in_for": "iA Writer Mono",
          "use": "Dot-grid texture in the hook"
        }
      ],
      "elements": [
        {
          "name": "Gold highlight headline",
          "note": "Hook headline staggered in word by word; a metallic-gold bar swipes behind 'agents.' and the word turns dark inside the bar.",
          "src": "/projects/notion-concept-social/research/elements/01-gold-highlight-headline.webp"
        },
        {
          "name": "Workspace sidebar",
          "note": "App window rebuilt from rectangles and text; rows slide in from the left and a gold selected-row tint steps down the list.",
          "src": "/projects/notion-concept-social/research/elements/02-workspace-sidebar.webp"
        },
        {
          "name": "Agent composer",
          "note": "Dark composer with a gold border and soft glow; the prompt types in with a caret and the send button triggers a gold click ripple.",
          "src": "/projects/notion-concept-social/research/elements/03-agent-composer.webp"
        },
        {
          "name": "Agent step panel",
          "note": "The composer card grows into a tall chat panel; a user bubble, 'Working for 19s' and four gold-bulleted steps arrive 8 frames apart.",
          "src": "/projects/notion-concept-social/research/elements/04-agent-step-panel.webp"
        },
        {
          "name": "Auto pill",
          "note": "Push-through into the 'Auto' label, which lands as a large pill with a metallic-gold ring and a rolling slot reel.",
          "src": "/projects/notion-concept-social/research/elements/05-auto-pill.webp"
        },
        {
          "name": "Wordmark lockup stand-in",
          "note": "Reversed cube stand-in with a bold wordmark, a faint gold glow and a tilted gold light sweep across the letters.",
          "src": "/projects/notion-concept-social/research/elements/06-wordmark-lockup.webp"
        }
      ],
      "motion": [
        "Five beats in 450 frames (hook, product reveal, agent, Auto, end card); each beat opens on the previous beat's last frame, so every cut is seamless.",
        "Calm, decelerating entrances (16-frame expo-out, 24 px rise, no bounce) and 8-frame ease-in exits, with page-scroll pushes and card-to-panel growth as transitions.",
        "Music at 100 BPM in D-flat major: one eighth note is exactly 9 frames, so every cut lands on the eighth-note grid.",
        "The end card holds the lockup for about 2 seconds while a gold light sweep crosses the wordmark."
      ]
    },
    heroSlideshow: true,
  },
  // Projects with `live` open straight into the scene; there is no case-study page in between.
  // The clips play on the archive card. The scenes are built from room/ by `npm run build:room`.
  {
    slug: 'interactive-room',
    title: 'Interactive Room',
    group: 'Web',
    category: 'Interactive 3D Website',
    live: '/room/index.html',
    thumbnail: '/projects/interactive-room/thumbnail.webp',
    clips: [
      { src: '/projects/interactive-room/clips/01-curtains-and-lamp.mp4', poster: '/projects/interactive-room/clips/01-curtains-and-lamp.webp', caption: 'Curtains and lamp' },
      { src: '/projects/interactive-room/clips/02-window-at-night.mp4', poster: '/projects/interactive-room/clips/02-window-at-night.webp', caption: 'The window open at night' },
      { src: '/projects/interactive-room/clips/03-bedsheet.mp4', poster: '/projects/interactive-room/clips/03-bedsheet.webp', caption: 'Pulling the bedsheet' },
      { src: '/projects/interactive-room/clips/04-shelf.mp4', poster: '/projects/interactive-room/clips/04-shelf.webp', caption: 'Zooming in on the shelf' },
    ],
  },
  {
    slug: 'night-bazaar',
    title: 'Night Bazaar',
    group: 'Web',
    category: 'Interactive 3D Website',
    live: '/bazaar/index.html',
    thumbnail: '/projects/night-bazaar/thumbnail.webp',
    clips: [
      { src: '/projects/night-bazaar/clips/01-rain-and-neon.mp4', poster: '/projects/night-bazaar/clips/01-rain-and-neon.webp', caption: 'Rain and neon' },
      { src: '/projects/night-bazaar/clips/02-power-cut.mp4', poster: '/projects/night-bazaar/clips/02-power-cut.webp', caption: 'Power cut' },
      { src: '/projects/night-bazaar/clips/03-tv-shop.mp4', poster: '/projects/night-bazaar/clips/03-tv-shop.webp', caption: 'The TV shop' },
    ],
  },
  {
    slug: 'old-computer',
    title: 'The Old Computer',
    group: 'Web',
    category: 'Interactive 3D Website',
    live: '/computer/index.html',
    thumbnail: '/projects/old-computer/thumbnail.webp',
    clips: [
      { src: '/projects/old-computer/clips/01-sit-down.mp4', poster: '/projects/old-computer/clips/01-sit-down.webp', caption: 'Sit down' },
      { src: '/projects/old-computer/clips/02-paint.mp4', poster: '/projects/old-computer/clips/02-paint.webp', caption: 'Paint' },
      { src: '/projects/old-computer/clips/03-auto-rush.mp4', poster: '/projects/old-computer/clips/03-auto-rush.webp', caption: 'Auto Rush' },
    ],
  },
  // Built from 24th-hour/ by `npm run build:24th-hour`; it has an archive group of its own.
  {
    slug: 'the-24th-hour',
    title: 'The 24th Hour',
    group: 'Story',
    category: 'Scroll-Driven 3D Story',
    live: '/24th-hour/index.html',
    thumbnail: '/projects/the-24th-hour/thumbnail.webp',
    clips: [
      { src: '/projects/the-24th-hour/clips/01-first-galaxies.mp4', poster: '/projects/the-24th-hour/clips/01-first-galaxies.webp', caption: 'The first galaxies' },
      { src: '/projects/the-24th-hour/clips/02-early-earth.mp4', poster: '/projects/the-24th-hour/clips/02-early-earth.webp', caption: 'Rain becomes oceans' },
      { src: '/projects/the-24th-hour/clips/03-black-hole.mp4', poster: '/projects/the-24th-hour/clips/03-black-hole.webp', caption: 'The last black hole' },
    ],
  },
  // Blender shaders, one project each
  ...shaders,
  // Built from last-wind/ by `npm run build:last-wind`; it has an archive group of its own.
  // It plays with a keyboard or gamepad only, so the category says so.
  {
    slug: 'the-last-wind',
    title: 'The Last Wind',
    group: 'Games',
    category: 'Exploration Game · Keyboard',
    live: '/last-wind/index.html',
    thumbnail: '/projects/the-last-wind/thumbnail.webp',
    clips: [
      { src: '/projects/the-last-wind/clips/01-crash-site.mp4', poster: '/projects/the-last-wind/clips/01-crash-site.webp', caption: 'The crash site' },
      { src: '/projects/the-last-wind/clips/02-the-ridge.mp4', poster: '/projects/the-last-wind/clips/02-the-ridge.webp', caption: 'Over the ridge' },
      { src: '/projects/the-last-wind/clips/03-stones-wake.mp4', poster: '/projects/the-last-wind/clips/03-stones-wake.webp', caption: 'The stones wake' },
    ],
  },
  {
    slug: 'stylized-river-generator',
    title: 'Stylized River Generator',
    group: '3D',
    category: '3D Tool',
    description:
      'A spline-based generator for stylized rivers, built for low-poly scenes.',
    // To fill in: scope, tools, stills and clips (sections stay hidden while empty)
    bullets: [],
    skills: [],
    thumbnail: '',
    stills: [],
    clips: [],
  },
  {
    slug: 'procedural-cloud-generator',
    title: 'Procedural Cloud Generator',
    group: '3D',
    category: '3D Tool',
    description:
      'A procedural generator for stylized clouds, built for low-poly scenes.',
    // To fill in: scope, tools, stills and clips (sections stay hidden while empty)
    bullets: [],
    skills: [],
    thumbnail: '',
    stills: [],
    clips: [],
  },
];
