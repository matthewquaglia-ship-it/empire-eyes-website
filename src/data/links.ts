// Artist-level profile links (used in Follow section)
// To update: change the url for each platform
export const artistLinks = [
  { name: "Spotify",       url: "https://open.spotify.com/artist/6fvpctR3TvJWAnRI0Q8wWe" },
  { name: "Apple Music",   url: "https://music.apple.com/us/artist/empire-eyes/1672824701" },
  { name: "YouTube Music", url: "https://music.youtube.com/channel/UCsqBvJcVsGXQg0yzxqJAZZA" },
  { name: "TIDAL",         url: "https://listen.tidal.com/artist/37490305" },
  { name: "Bandcamp",      url: "https://empireeyes.bandcamp.com/" },
  { name: "SoundCloud",    url: "https://soundcloud.com/empireeyes" },
  { name: "Deezer",        url: "https://link.deezer.com/s/32X2QWbJZKyGa8RAUaydg" },
] as const;

export const socialLinks = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/empire.eyes/",
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@empire.eyes.official",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@empireeyes",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/empireeyesmusic",
  },
] as const;

export const videos = [
  {
    id: "YJ-j4XXeEMc",
    title: "Forever",
    label: "Music Video",
    year: 2026,
    thumb: "/images/forever-frame.jpg",
    sat: "MEDIASAT",
    // READ write-up (paragraphs split on a blank line), shown above the viewer
    lore: `Director's note — Michael Spagnoletti\n\nWhen I heard Forever, I fell in love with the pulsing drive of the synthesiser. It reminded me of the many times Matt and I drove around Adelaide, listening to music and talking about life. I was really interested in bringing this idea to the visuals of the song, however, I wanted the music clip to arise organically through creative play.\n\nSo one night, after setting up our friend's gigantic screen and playing around with its inputs, we somehow decided to live-cast our phone, which began capturing this warping imagery of whoever was in front of it. This movement, and in particular, the time dilation of the background caused by the lag in the live stream meshed with the song in such a unique way that we knew we were onto something special. It all fell into place.`,
    reel: [
      { url: "/media/tv/teaser-forever.mp4", title: "FOREVER", sub: "MUSIC VIDEO · TEASER", file: "FOREVER_TEASER.MP4", focus: 0.35 },
      { url: "/media/tv/bts-forever.mp4", title: "FOREVER", sub: "ON SET · MV SHOOT", date: "NOV 11 2025", file: "FOREVER_ON_SET.MP4" },
      { url: "/media/tv/bts-forever-setup.mp4", title: "FOREVER", sub: "SETTING UP", date: "NOV 11 2025", file: "FOREVER_SETUP.MP4", focus: 0.45 },
      { url: "/media/tv/bts-3766.mp4", title: "FOREVER", sub: "ON SET · MV SHOOT #2", file: "THE_CAR_SHOT.MP4" },
      { url: "/media/tv/bts-forever-car.mp4", title: "FOREVER", sub: "THE CAR", date: "NOV 11 2025", file: "FOREVER_CAR.MP4", focus: 0.65 },
      { url: "/media/tv/bts-forever-crew.mp4", title: "FOREVER", sub: "DIRECTOR: MICHAEL SPAGNOLETTI", date: "NOV 11 2025", file: "FOREVER_CREW.MP4", focus: 0.3 },
    ],
  },
  {
    id: "XbyrTjEagsU",
    title: "In Time",
    label: "Official Music Video",
    year: 2024,
    // READ write-up (paragraphs split on a blank line) and the clips shown in its viewer
    lore: `In Time was shot on a warm weeknight in the city, in Adelaide, with my siblings helping out. We hung out and played with shots that looked cool, and it was the first time I'd turned my filmmaking toward one of my own songs.\n\nI wasn't chasing a narrative. The film came more from my love of the photography of cinema, and I wanted something that would sit alongside the music rather than pull attention from it. Each shot tells a piece of a story without a clear direction, drifting into abstraction, and that suits what the song is about.\n\n"In Time" is about the swing between feeling deeply connected, to myself and to something bigger, and losing that clarity altogether. It closes on a kind of certainty: "Even when you doubt me, I'll be out here floating In Time." The moments when I'm lost, running or doubtful are exactly when to reach for that connection, not turn away and spiral down.\n\nThat's the escalator scene, where I'm moving up and down at the same time. You can watch it being edited below, in IN TIME · IN THE EDIT.`,
    reel: [
      { url: "/media/tv/cin-intime-02.mp4", title: "IN TIME", sub: "STILL 01", file: "IN_TIME_SHOOT_01.MP4" },
      { url: "/media/tv/bts-intime-01.mp4", title: "IN TIME SHOOT", sub: "BTS 01", file: "IN_TIME_BTS_01.MP4" },
      { url: "/media/tv/cin-intime-03.mp4", title: "IN TIME", sub: "STILL 02", file: "IN_TIME_SHOOT_02.MP4" },
      { url: "/media/tv/cin-intime-04.mp4", title: "IN TIME", sub: "STILL 03", file: "IN_TIME_SHOOT_03.MP4" },
      { url: "/media/tv/bts-intime-02.mp4", title: "IN TIME", sub: "BTS 02", file: "IN_TIME_BTS_02.MP4" },
      { url: "/media/tv/cin-intime-05.mp4", title: "IN TIME", sub: "STILL 04", file: "IN_TIME_SHOOT_04.MP4" },
      { url: "/media/tv/cin-intime-06.mp4", title: "IN TIME", sub: "STILL 05", file: "IN_TIME_SHOOT_05.MP4" },
      { url: "/media/tv/bts-intime-03.mp4", title: "IN TIME", sub: "BTS 03", file: "IN_TIME_BTS_03.MP4" },
      { url: "/media/tv/cin-intime-07.mp4", title: "IN TIME", sub: "STILL 06", file: "IN_TIME_SHOOT_06.MP4" },
      { url: "/media/tv/bts-0141.mp4", title: "IN TIME", sub: "IN THE EDIT", file: "IN_THE_EDIT.MP4" },
      { url: "/media/tv/cin-intime-08.mp4", title: "IN TIME", sub: "STILL 07", file: "IN_TIME_SHOOT_07.MP4" },
      { url: "/media/tv/bts-intime-04.mp4", title: "IN TIME", sub: "BTS 04", file: "IN_TIME_BTS_04.MP4" },
      { url: "/media/tv/cin-intime-09.mp4", title: "IN TIME", sub: "STILL 08", file: "IN_TIME_SHOOT_08.MP4" },
      { url: "/media/tv/cin-intime-10.mp4", title: "IN TIME", sub: "STILL 09", file: "IN_TIME_SHOOT_09.MP4" },
    ],
  },
  {
    id: "u6ERoY_wHrM",
    title: "Set Me Free",
    label: "Music Video",
    year: 2026,
  },
  {
    id: "kSdhvDhXHv8",
    title: "Satori 悟り",
    label: "Music Video",
    year: 2026,
  },
] as const;

export const releases = [
  {
    title: "In Time",
    type: "Single",
    year: 2023,
    datePublished: "2023-03-24",
    genre: "Alternative / Future Pop",
    artwork: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02b7d426ba878feddd1ebf844e",
    lore: `Since 2017, I have been working on developing a sonic language that would allow me to construct a sonic landscape for myself and the listener. It takes much patience to define yourself artistically and to truly move away from what's being done, and into trusting something from within — but it's a journey worth taking to reach the gold.\n\nThe first release In Time came from a period where I was almost driven to create manically. All I remember was being in the studio. I don't remember what I did in there, or what I was doing when I wasn't in there — but the skeleton of this track was created, and over the ensuing year I completed the song, mixed it and had it mastered, and finally released it in March 2023.\n\nThis is my first release, with much more to come. I hope that anyone who comes along for the ride is aware of my gratitude and love for being part of my timeless world.\n\nPeace and Love — empire eyes xx`,
    platforms: [
      { name: "Spotify",       url: "https://open.spotify.com/track/5K7fXLvPYSHA1R7MQa9qdL" },
      { name: "Apple Music",   url: "https://music.apple.com/au/album/in-time/1672839376?i=1672839377" },
      { name: "YouTube Music", url: "https://music.youtube.com/playlist?list=OLAK5uy_lLTp_ZvOhdUVPwQtcywo1A64TAf8Dk7NM" },
      { name: "TIDAL",         url: "https://tidal.com/browse/track/277682490" },
      { name: "Bandcamp",      url: "https://empireeyes.bandcamp.com/track/in-time" },
      { name: "SoundCloud",    url: "https://soundcloud.com/empireeyes/in-time" },
      { name: "Deezer",        url: "https://deezer.page.link/8nG6TR2d9YHGMcFLA" },
    ],
  },
  {
    title: "TILT",
    type: "Album",
    year: 2024,
    datePublished: "2024-11-22",
    genre: "Alternative / Future Pop",
    tracks: 8,
    tracklist: ["Intro", "Set Me Free", "Save The World", "Even When", "TILT", "In Time", "Modues", "Satori"],
    artwork: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0224aef36d2462017b385c2c0a",
    lore: `The album is named after the permanent condition - the distance between what we've built and what's actually there. Not a crisis. Not a breakdown. The quiet hum of a world still running but no longer running on what it thinks it's running on.\n\nEverything looks normal. The lights are on. The systems hold. But something underneath has shifted, and the music knows it before you do.\n\nEach track moves through degrees of awareness. The early sound is held, coherent - compensation working invisibly, a cost you feel in the texture before you hear it in the melody. Then something gives. Not all at once - a sound that shouldn't be there, a silence where the structure used to hold, a moment where the ground you were standing on reveals itself as something built, not something real.\n\nThe album doesn't resolve into answers. It thins the walls. It stays close enough to the edge that whatever lives on the other side - raw, ancient, indifferent to everything we've constructed - can reach through.\n\nTILT is not the sound of things falling apart. It is the sound of finally seeing what was always underneath. And choosing to keep listening.\n\nSatori. Drama and busyness used to be cool, but peace holds the key. In a busy world, it's hard to see the light breach — take yourself outside the grind. Who knows what the silence may teach.\n\nEven When pays respect to those who will look up to the sky tonight and, instead of seeing the stars, are met with the bright lights of bombs in flight. To all those beautiful souls who may or may not see tomorrow, who may or may not be able to see out their dreams — this is a love letter. "I'll be there my love, Even when the fallen pull you down..." A commitment to maintain hope even when there appears to be none.\n\nThe future is wired\nDestiny inspired\nHistory turns in its graves\nat those to be lost\nto a new way of turning the clock\nWhere the Soul is forgotten\nin place of the machine\n\nWe wonder what happened\nCan't see how it matters\nSo it sneaks up from behind\nto reveal itself again\nand leave you the puppet\nto its new found grip\non the minds of the friends\nwe once found solace in\n\n..Or maybe I changed\nwhen I realised the robot was I\nmoving within a vision\nprecluded by the trauma\nof a past that was circumstantial\nAuthored by those who made me\nOpen your eyes, it's time to realise\nThe empire that you hide from is right in front of your eyes…`,
    platforms: [
      { name: "Spotify",       url: "https://open.spotify.com/album/5DFrs1CRPRYn0Xu0canyOH" },
      { name: "Apple Music",   url: "https://music.apple.com/au/album/tilt/1777806382" },
      { name: "YouTube Music", url: "https://music.youtube.com/playlist?list=OLAK5uy_meY1niEwsg7StKn0dP8AdCpbOe8Q0v-9k" },
      { name: "TIDAL",         url: "https://tidal.com/browse/album/397376823" },
      { name: "Bandcamp",      url: "https://empireeyes.bandcamp.com/album/tilt" },
      { name: "SoundCloud",    url: "https://soundcloud.com/empireeyes/sets/tilt" },
      { name: "Deezer",        url: "https://deezer.page.link/31CDv2kKLhAqJVGG9" },
    ],
  },
  {
    title: "Forever",
    type: "Single",
    year: 2026,
    datePublished: "2026-11-27",
    genre: "Alternative / Future Pop",
    artwork: "/images/forever-single.jpg",
    // Press coverage: used in the page's structured data (schema.org) for search engines
    press: [
      {
        outlet: "The Note",
        headline: "Friday Favourites: The Best New Tracks of the Week 27/11/26",
        url: "https://www.thenote.com.au/news/friday-favourites-the-best-new-tracks-of-the-week-27-11-26",
        datePublished: "2026-11-27",
      },
    ],
    lore: `Forever is the first single from Disco Volante, the second album from Adelaide's Empire Eyes. Driven by a pulsing synthesiser, it's a song about letting go and becoming comfortable with things falling away. It came together in one night. "Away from the noise of the city, I found myself in one of those creative flows, where things went quiet around me and I felt like I was just riding the wave," says Matthew Quaglia.\n\n"Forever is about letting go, about becoming comfortable with things falling away. While we were filming, an accidental delay on the screen echoed my performance back behind me, and that was the song right there: the present slipping into the past while you're still in it."`,
    platforms: [
      { name: "Spotify",       url: "https://open.spotify.com/track/14GXKz1eKEd81JmOIntvDB" },
      { name: "Apple Music",   url: "https://music.apple.com/au/album/forever/6828719590?i=6828719591" },
      { name: "YouTube Music", url: "https://music.youtube.com/watch?v=Gbgqa0FZT-c" },
      { name: "TIDAL",         url: "https://tidal.com/track/574522487/u" },
      { name: "Bandcamp",      url: "https://empireeyes.bandcamp.com/track/forever-2" },
      { name: "SoundCloud",    url: "https://on.soundcloud.com/0038CIwyoZeQPIUfhF" },
      { name: "Deezer",        url: "https://www.deezer.com/track/4380730101" },
    ],
  },
  {
    title: "Disco Volante",
    type: "Album",
    year: 2026,
    genre: "Alternative / Future Pop",
    artwork: "/images/disco-volante.jpg",
    // READ write-up (paragraphs split on a blank line)
    lore: `Disco Volante explores the journey of rediscovery after the fall. The world around us has shown its cards, and all that's left is to look up, in hope that there's something bigger to guide the way forward. The ultimate consolation is a connection that wants to be built on the rubble of what doesn't stand on its own.\n\nAnd as we walk this road, the floor feels thin. A new way to see it all arrives in puzzles and pieces, when we choose to listen into the silence instead of bowing to the loudest thing in the room. We become extraterrestrial to our own experience, until we let go of the idea of forever, learning instead that not knowing may take me there, beyond the smallness of space time.\n\nSomething moves at the threshold between what we know and what we can't yet hold. Not inside the walls and not beyond them — it appears at the membrane and then is gone. It isn't trying to land or be classified. Strange to those who live entirely inside the walls, but not threatening. Just genuinely unclassifiable.\n\nWhen I think it's me, I kiss myself, and something bigger rolls its eyes, because everything's divided by me.\n\nThe saucer doesn't explain itself. Disco Volante means flying saucer — a disc that skims surfaces rather than being rooted in them. Not a creature of depth or of height, but of the between. The horizontal threshold. The membrane itself, given form and motion. Until we land again, I guess that's what we'll be.`,
    tracklist: ["This Road", "Kiss Yourself", "Forever", "See It All", "Divided by Me", "Space Time", "Take Me There", "Consolation"],
    platforms: [
      { name: "Spotify",       url: "https://open.spotify.com/album/437A1WZXDVPkcVTLuG00wj" },
      { name: "Apple Music",   url: "https://music.apple.com/au/album/disco-volante/6829378932" },
      { name: "YouTube Music", url: "https://music.youtube.com/playlist?list=OLAK5uy_l49LqUpG8sHJ7Gyb3PAXgUPs8u683K9SY" },
      { name: "TIDAL",         url: "https://tidal.com/browse/album/575034878" },
      { name: "Bandcamp",      url: "https://empireeyes.bandcamp.com/album/disco-volante" },
      { name: "SoundCloud",    url: "https://soundcloud.com/empireeyes/sets/disco-volante-master-20" },
      { name: "Deezer",        url: "https://www.deezer.com/album/1135884121" },
      { name: "Amazon Music",  url: "https://music.amazon.com/albums/B0HPZPK53T" },
    ],
  },
] as const;

export const artist = {
  name: "Empire Eyes",
  label: "ArteMusique",
  subscribeUrl: "https://empireeyesmusic.substack.com",
} as const;
