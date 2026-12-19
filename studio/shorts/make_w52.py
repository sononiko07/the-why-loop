"""Shorts for Dec 22-26 (3/day: 10:00, 16:00, 19:00)."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
P = lambda f, c="NASA": {"photo": f"photos/{f}", "credit": c}
V = lambda f, c="NASA": {"clip": f"clips/{f}.mp4", "credit": c}
I = lambda n: {"illus": n}
BM = "GSFC_20171208_Archive_e001386.jpg"
SDO = "NASA/SDO"
JPL = "NASA/JPL-Caltech"

def L(text, visual, big=None):
    d = {"text": text, "visual": visual}
    if big: d["big"] = big
    return d

def S(id, date, slot, title, yt, desc, tags, lines):
    return dict(id=id, date=date, slot=slot, title=title, yt=yt, desc=desc, tags=tags, lines=lines)

shorts = [
 # ---------------- Tue 22 ----------------
 S("w-neutron", "2026-12-22", "10:00", "A sugar cube of this weighs a *billion tonnes*",
  "A sugar cube of this star weighs a billion tonnes 🤯 #space",
  "A sugar-cube-sized piece of a neutron star would weigh about a billion tonnes on Earth. Source: NASA. Images: NASA/JPL-Caltech, NASA/SDO. #space #neutronstar #shorts",
  ["neutron star", "space facts", "astronomy", "shorts", "the why loop"], [
  L("A piece of this star the size of a sugar cube would weigh about a billion tonnes.", P("pulsar.jpg", JPL), "1 bn tonnes"),
  L("It's called a neutron star.", P("pulsar.jpg", JPL)),
  L("It's what's left when a giant star explodes.", V("sun_eruption", SDO)),
  L("The core collapses, squeezing more than the mass of our Sun into a ball about twenty kilometres wide.", V("sun_full", SDO), "20 km"),
  L("That's roughly the size of a city.", V("earth_lights")),
  L("Atoms get crushed so hard that their electrons and protons merge into neutrons.", I("atom")),
  L("Some of them spin hundreds of times every second.", P("pulsar.jpg", JPL)),
  L("Sweeping beams of radiation across space like a lighthouse.", P("pulsar.jpg", JPL)),
  L("So next time you pick up a sugar cube, remember:", P("pulsar.jpg", JPL))]),
 S("w-saturn", "2026-12-22", "16:00", "Saturn would *float* in water",
  "Saturn would FLOAT in a giant bathtub 🪐 #space",
  "Saturn is less dense than water: about 0.69 grams per cubic centimetre. In a bathtub big enough, it would float. Source: NASA. Images: NASA/JPL/Space Science Institute. #space #saturn #shorts",
  ["saturn", "space facts", "planets", "shorts", "the why loop"], [
  L("Saturn is so light for its size that it would float in water.", P("PIA06193.jpg", "NASA/JPL/Space Science Institute")),
  L("It's the second biggest planet, about nine times wider than Earth.", P("PIA06193.jpg", "NASA/JPL/Space Science Institute"), "9x"),
  L("But it's made mostly of hydrogen and helium, the lightest elements there are.", I("atom")),
  L("On average, Saturn is only about seventy percent as dense as water.", P("PIA06193.jpg", "NASA/JPL/Space Science Institute"), "0.69 g/cm³"),
  L("Water is one gram per cubic centimetre. Saturn, zero point six nine.", P(BM)),
  L("So in a bathtub big enough to hold it, Saturn would bob on the surface.", P("PIA06193.jpg", "NASA/JPL/Space Science Institute")),
  L("The tub would need to be wider than a hundred and twenty thousand kilometres.", P("PIA06193.jpg", "NASA/JPL/Space Science Institute"), "120,000 km"),
  L("It's the only planet in our Solar System less dense than water.", P("PIA06193.jpg", "NASA/JPL/Space Science Institute")),
  L("So if you ever find a big enough bath, remember:", P("PIA06193.jpg", "NASA/JPL/Space Science Institute"))]),
 S("w-lightning", "2026-12-22", "19:00", "Lightning is *5x hotter* than the Sun",
  "Lightning is 5 times hotter than the Sun's surface ⚡ #science",
  "A lightning bolt can heat the air to about 30,000 °C - roughly five times hotter than the surface of the Sun. Source: U.S. National Weather Service. Images: NASA. #science #lightning #shorts",
  ["lightning", "weather", "science facts", "shorts", "the why loop"], [
  L("A bolt of lightning is about five times hotter than the surface of the Sun.", P("iss073e0080280.jpg"), "5x"),
  L("For a split second, it heats the air to around thirty thousand degrees Celsius.", P("iss073e0080280.jpg"), "30,000°C"),
  L("The Sun's surface is about five thousand five hundred.", V("sun_surface", SDO), "5,500°C"),
  L("That sudden heat makes the air expand explosively.", P("iss073e0080280.jpg")),
  L("And that shock wave is the thunder you hear.", P("iss073e0080280.jpg")),
  L("Earth gets hit by lightning about forty to fifty times every second.", P(BM), "~45/s"),
  L("Astronauts on the space station can watch storms flash below them.", V("iss_earth")),
  L("All from a spark that lasts a fraction of a second.", P("iss073e0080280.jpg")),
  L("So next time you hear thunder, remember:", P("iss073e0080280.jpg"))]),
 # ---------------- Wed 23 ----------------
 S("w-olympus", "2026-12-23", "10:00", "This volcano is *2.5x taller* than Everest",
  "Mars has a volcano 2.5x taller than Everest 🌋 #space",
  "Olympus Mons on Mars rises about 22 km - roughly two and a half times the height of Mount Everest - and its base is about the size of Arizona. Source: NASA. Images: NASA/JPL. #space #mars #shorts",
  ["olympus mons", "mars", "volcano", "space facts", "shorts", "the why loop"], [
  L("The biggest volcano in the Solar System is on Mars.", P("PIA02982.jpg", "NASA/JPL")),
  L("It's called Olympus Mons.", P("PIA02982.jpg", "NASA/JPL")),
  L("It rises about twenty-two kilometres high.", P("PIA02982.jpg", "NASA/JPL"), "22 km"),
  L("That's about two and a half times taller than Mount Everest.", P("PIA02982.jpg", "NASA/JPL"), "2.5x"),
  L("And its base is roughly the size of the state of Arizona.", P("PIA02982.jpg", "NASA/JPL")),
  L("Mars has weaker gravity and no moving plates, so lava kept piling up in one place.", P("PIA19808.jpg", "NASA/JPL-Caltech/MSSS")),
  L("For millions of years.", P("PIA02982.jpg", "NASA/JPL")),
  L("Standing on its slopes, you might not even see the summit.", P("PIA19808.jpg", "NASA/JPL-Caltech/MSSS")),
  L("So next time you see a mountain, remember:", P("PIA02982.jpg", "NASA/JPL"))]),
 S("w-aurora", "2026-12-23", "16:00", "Auroras are the *Sun* hitting our air",
  "This is what auroras look like from space 🌌 #space",
  "Auroras happen when particles from the Sun crash into oxygen and nitrogen high in our atmosphere. Source: NASA. Images: NASA. #space #aurora #shorts",
  ["aurora", "northern lights", "space facts", "shorts", "the why loop"], [
  L("This is what the northern lights look like from space.", P("iss072e159172.jpg")),
  L("They start on the Sun.", V("sun_flare", SDO)),
  L("The Sun constantly blows out a stream of charged particles, called the solar wind.", V("sun_prom", SDO)),
  L("Earth's magnetic field steers some of them toward the poles.", P(BM)),
  L("There, they slam into our atmosphere, about one hundred to three hundred kilometres up.", P("iss072e159172.jpg"), "100-300 km"),
  L("Oxygen glows green, and sometimes red.", P("iss072e159172.jpg")),
  L("Nitrogen adds blue and purple.", P("iss072e159172.jpg")),
  L("Astronauts on the space station often fly right through the glow.", V("iss_earth")),
  L("So next time you see the sky dancing, remember:", P("iss072e159172.jpg"))]),
 S("w-pluto", "2026-12-23", "19:00", "Pluto hasn't finished *one orbit* since we found it",
  "Pluto hasn't finished one orbit since we discovered it 🪐 #space",
  "Pluto takes about 248 Earth years to orbit the Sun. It was discovered in 1930, so it won't complete its first orbit since discovery until about 2178. Source: NASA. Images: NASA/Johns Hopkins APL/SwRI. #space #pluto #shorts",
  ["pluto", "new horizons", "space facts", "shorts", "the why loop"], [
  L("Since we discovered Pluto, it hasn't finished a single trip around the Sun.", P("PIA19952.jpg", "NASA/JHUAPL/SwRI")),
  L("Pluto was found in nineteen thirty.", P("PIA19952.jpg", "NASA/JHUAPL/SwRI"), "1930"),
  L("But one Pluto year lasts about two hundred and forty-eight Earth years.", P("PIA19952.jpg", "NASA/JHUAPL/SwRI"), "248 yrs"),
  L("It orbits so far away that sunlight takes over five hours to reach it.", V("sun_full", SDO), "5+ h"),
  L("It will only complete its first orbit since discovery around the year twenty-one seventy-eight.", P("PIA19952.jpg", "NASA/JHUAPL/SwRI"), "2178"),
  L("In twenty fifteen, the New Horizons probe flew past and took this photo.", P("PIA19952.jpg", "NASA/JHUAPL/SwRI")),
  L("That bright heart shape is a giant plain of nitrogen ice.", P("PIA19952.jpg", "NASA/JHUAPL/SwRI")),
  L("Nobody alive today will see Pluto finish that lap.", P("PIA19952.jpg", "NASA/JHUAPL/SwRI")),
  L("So if anyone asks how long a year is, remember:", P("PIA19952.jpg", "NASA/JHUAPL/SwRI"))]),
 # ---------------- Thu 24 ----------------
 S("w-redspot", "2026-12-24", "10:00", "This storm is *bigger than Earth*",
  "Jupiter has a storm bigger than Earth 🌪️ #space",
  "Jupiter's Great Red Spot is a storm wider than Earth that has been observed for more than 150 years. Source: NASA. Images: NASA/JPL-Caltech/SwRI/MSSS. #space #jupiter #shorts",
  ["jupiter", "great red spot", "space facts", "shorts", "the why loop"], [
  L("This storm on Jupiter is wider than the whole Earth.", P("PIA21772.jpg", "NASA/JPL-Caltech/SwRI/MSSS")),
  L("It's called the Great Red Spot.", P("PIA21772.jpg", "NASA/JPL-Caltech/SwRI/MSSS")),
  L("Astronomers have watched it for more than one hundred and fifty years.", P("PIA21376.jpg", "NASA/JPL-Caltech/SwRI/MSSS"), "150+ yrs"),
  L("Its winds can reach over four hundred kilometres per hour.", P("PIA21772.jpg", "NASA/JPL-Caltech/SwRI/MSSS"), "400+ km/h"),
  L("Jupiter has no solid ground to slow a storm down.", P("PIA21376.jpg", "NASA/JPL-Caltech/SwRI/MSSS")),
  L("So it just keeps spinning.", P("PIA21772.jpg", "NASA/JPL-Caltech/SwRI/MSSS")),
  L("But it's slowly shrinking. A century ago, it could fit about three Earths.", P(BM)),
  L("NASA's Juno probe took this close-up.", P("PIA21772.jpg", "NASA/JPL-Caltech/SwRI/MSSS")),
  L("So next time you complain about the weather, remember:", P("PIA21772.jpg", "NASA/JPL-Caltech/SwRI/MSSS"))]),
 S("w-europa", "2026-12-24", "16:00", "This moon has *more water* than Earth",
  "This moon may have more water than Earth 🌊 #space",
  "Jupiter's moon Europa likely hides a salty ocean under its ice, with about twice as much water as all of Earth's oceans. Source: NASA. Images: NASA/JPL-Caltech/SETI Institute. #space #europa #shorts",
  ["europa", "jupiter moon", "ocean", "space facts", "shorts", "the why loop"], [
  L("This little moon may hold more water than all of Earth's oceans.", P("PIA19048.jpg", "NASA/JPL-Caltech/SETI Institute")),
  L("It's Europa, one of Jupiter's moons.", P("PIA19048.jpg", "NASA/JPL-Caltech/SETI Institute")),
  L("It's a bit smaller than our own Moon.", P("as11-40-5874.jpg")),
  L("Under its icy shell, scientists think there's a deep, salty ocean.", P("PIA19048.jpg", "NASA/JPL-Caltech/SETI Institute")),
  L("With about twice as much water as all the oceans on Earth.", P(BM), "2x"),
  L("Jupiter's gravity squeezes the moon and keeps that water from freezing.", P("PIA21376.jpg", "NASA/JPL-Caltech/SwRI/MSSS")),
  L("Those cracks on the surface may be where water pushed up.", P("PIA19048.jpg", "NASA/JPL-Caltech/SETI Institute")),
  L("NASA's Europa Clipper is on its way to study it.", V("launch_ascent")),
  L("So when you think of oceans, remember:", P("PIA19048.jpg", "NASA/JPL-Caltech/SETI Institute"))]),
 S("w-sun-loss", "2026-12-24", "19:00", "The Sun loses *4 million tonnes* every second",
  "The Sun loses 4 million tonnes every second ☀️ #space",
  "Through nuclear fusion, the Sun turns about 4 million tonnes of matter into energy every second. Source: NASA. Images: NASA/SDO. #space #sun #shorts",
  ["sun", "nuclear fusion", "space facts", "shorts", "the why loop"], [
  L("Every second, the Sun loses about four million tonnes of mass.", V("sun_full", SDO), "4M tonnes"),
  L("It doesn't fall off. It turns into light.", V("sun_flare", SDO)),
  L("In the core, hydrogen atoms fuse into helium.", I("sunlayers")),
  L("The helium weighs a tiny bit less than the hydrogen that made it.", I("atom")),
  L("That missing mass becomes energy, as in Einstein's E equals m c squared.", V("sun_surface", SDO), "E = mc²"),
  L("That's the sunlight warming your face right now.", P("iss072e487315.jpg")),
  L("And it's barely a scratch: the Sun has enough fuel for about five billion more years.", V("sun_loops", SDO), "5 bn yrs"),
  L("Four million tonnes a second, every second, for billions of years.", V("sun_closeup", SDO)),
  L("So next time you feel the sunshine, remember:", V("sun_full", SDO))]),
 # ---------------- Fri 25 ----------------
 S("w-boomerang", "2026-12-25", "10:00", "The *coldest* place in the universe",
  "The coldest known place in the universe 🥶 #space",
  "The Boomerang Nebula is about -272 °C, just one degree above absolute zero and colder than the background of space. Source: NASA/ESA. Images: NASA/ESA/STScI, NRAO/AUI/NSF. #space #nebula #shorts",
  ["boomerang nebula", "coldest place", "space facts", "shorts", "the why loop"], [
  L("This cloud of gas is the coldest place we know of in the universe.", P("GSFC_20171208_Archive_e001361.jpg", "NASA/ESA/NRAO")),
  L("It's called the Boomerang Nebula.", P("GSFC_20171208_Archive_e001361.jpg", "NASA/ESA/NRAO")),
  L("Its temperature is about minus two hundred and seventy-two degrees Celsius.", P("GSFC_20171208_Archive_e001361.jpg", "NASA/ESA/NRAO"), "-272°C"),
  L("Just one degree above absolute zero, the coldest anything can be.", I("atom"), "1 K"),
  L("That's even colder than the empty space around it.", P("GSFC_20171208_Archive_e001361.jpg", "NASA/ESA/NRAO")),
  L("A dying star is blasting out gas at high speed.", P("GSFC_20171208_Archive_e001361.jpg", "NASA/ESA/NRAO")),
  L("As the gas expands, it cools down, like spray from a can.", P("GSFC_20171208_Archive_e001361.jpg", "NASA/ESA/NRAO")),
  L("It's about five thousand light-years away from us.", P("GSFC_20171208_Archive_e001361.jpg", "NASA/ESA/NRAO"), "5,000 ly"),
  L("So next time you think it's cold outside, remember:", P("GSFC_20171208_Archive_e001361.jpg", "NASA/ESA/NRAO"))]),
 S("w-io", "2026-12-25", "16:00", "This moon has *400 volcanoes*",
  "This moon has about 400 active volcanoes 🌋 #space",
  "Jupiter's moon Io is the most volcanically active world in the Solar System, with roughly 400 active volcanoes. Source: NASA. Images: NASA/JPL/University of Arizona. #space #io #shorts",
  ["io", "jupiter moon", "volcanoes", "space facts", "shorts", "the why loop"], [
  L("This moon is the most volcanic place in the Solar System.", P("PIA01081.jpg", "NASA/JPL/University of Arizona")),
  L("It's Io, one of Jupiter's moons.", P("PIA01081.jpg", "NASA/JPL/University of Arizona")),
  L("It has around four hundred active volcanoes.", P("PIA01081.jpg", "NASA/JPL/University of Arizona"), "400"),
  L("Some throw lava fountains hundreds of kilometres into space.", P("PIA01081.jpg", "NASA/JPL/University of Arizona")),
  L("Jupiter's huge gravity keeps squeezing and stretching it as it orbits.", P("PIA21376.jpg", "NASA/JPL-Caltech/SwRI/MSSS")),
  L("Like bending a paperclip back and forth until it gets hot.", P("PIA01081.jpg", "NASA/JPL/University of Arizona")),
  L("That heat melts rock deep inside.", P("PIA01081.jpg", "NASA/JPL/University of Arizona")),
  L("Those yellow and orange colours are sulphur from the eruptions.", P("PIA01081.jpg", "NASA/JPL/University of Arizona")),
  L("So next time you think Earth is restless, remember:", P("PIA01081.jpg", "NASA/JPL/University of Arizona"))]),
 S("w-phobos", "2026-12-25", "19:00", "This moon is *falling* into Mars",
  "This moon is slowly falling into Mars 💥 #space",
  "Mars' moon Phobos is spiralling inward by about 2 metres per century and could break apart into a ring in tens of millions of years. Source: NASA. Images: NASA/JPL-Caltech/University of Arizona. #space #mars #shorts",
  ["phobos", "mars moon", "space facts", "shorts", "the why loop"], [
  L("This moon is slowly falling toward Mars.", P("PIA10368.jpg", "NASA/JPL-Caltech/University of Arizona")),
  L("It's Phobos, the bigger of Mars' two moons.", P("PIA10368.jpg", "NASA/JPL-Caltech/University of Arizona")),
  L("It's only about twenty-seven kilometres across, and shaped like a potato.", P("PIA10368.jpg", "NASA/JPL-Caltech/University of Arizona"), "27 km"),
  L("It orbits so close that it circles Mars three times a day.", P("PIA19808.jpg", "NASA/JPL-Caltech/MSSS"), "3x/day"),
  L("Mars' gravity is pulling it closer by about two metres every century.", P("PIA10368.jpg", "NASA/JPL-Caltech/University of Arizona"), "2 m"),
  L("In some tens of millions of years, it could get torn apart.", P("PIA10368.jpg", "NASA/JPL-Caltech/University of Arizona")),
  L("And the pieces might form a ring around Mars.", P("PIA06193.jpg", "NASA/JPL/Space Science Institute")),
  L("Like a smaller version of Saturn's rings.", P("PIA06193.jpg", "NASA/JPL/Space Science Institute")),
  L("So next time you look at Mars, remember:", P("PIA10368.jpg", "NASA/JPL-Caltech/University of Arizona"))]),
 # ---------------- Sat 26 ----------------
 S("w-mercury", "2026-12-26", "10:00", "On Mercury, a day lasts *two years*",
  "On Mercury, one day lasts two years ☀️ #space",
  "On Mercury, one full day from sunrise to sunrise lasts about 176 Earth days, while a year lasts only 88. Source: NASA. Images: NASA/JHUAPL/Carnegie Institution. #space #mercury #shorts",
  ["mercury", "planets", "space facts", "shorts", "the why loop"], [
  L("On Mercury, one day lasts two years.", P("PIA15160.jpg", "NASA/JHUAPL/Carnegie")),
  L("Mercury races around the Sun in just eighty-eight Earth days.", V("sun_full", SDO), "88 days"),
  L("That's its year.", P("PIA15160.jpg", "NASA/JHUAPL/Carnegie")),
  L("But it spins very slowly.", P("PIA15160.jpg", "NASA/JHUAPL/Carnegie")),
  L("From one sunrise to the next takes about one hundred and seventy-six Earth days.", P("PIA15160.jpg", "NASA/JHUAPL/Carnegie"), "176 days"),
  L("So a single day lasts two full Mercury years.", P("PIA15160.jpg", "NASA/JHUAPL/Carnegie"), "2 years"),
  L("Daytime reaches about four hundred and thirty degrees Celsius.", V("sun_surface", SDO), "430°C"),
  L("And at night it drops to about minus one hundred and eighty.", P("PIA15160.jpg", "NASA/JHUAPL/Carnegie"), "-180°C"),
  L("So if you ever plan a weekend there, remember:", P("PIA15160.jpg", "NASA/JHUAPL/Carnegie"))]),
 S("w-clouds", "2026-12-26", "16:00", "A cloud weighs about *500 tonnes*",
  "A single cloud weighs about 500 tonnes ☁️ #science",
  "An average cumulus cloud holds about 500 tonnes of water - about the weight of 100 elephants. Source: USGS Water Science School. Images: NASA. #science #weather #shorts",
  ["clouds", "weather", "science facts", "shorts", "the why loop"], [
  L("A fluffy cloud weighs about five hundred tonnes.", P("iss071e378517.jpg"), "500 t"),
  L("That's roughly the weight of a hundred elephants.", P("iss071e378517.jpg"), "x100"),
  L("A typical cumulus cloud is made of countless tiny water droplets.", P("iss071e378517.jpg")),
  L("Each one is so small and light that rising warm air holds it up.", I("h2o")),
  L("Spread over a cloud a kilometre wide, they add up.", P("iss071e378517.jpg")),
  L("The air around the cloud weighs far more, so the cloud floats.", P(BM)),
  L("When droplets merge and grow heavy enough, they fall as rain.", V("earth_hurricane")),
  L("Storm clouds can hold far more water than that.", P("iss073e0080280.jpg")),
  L("So next time you look up at the sky, remember:", P("iss071e378517.jpg"))]),
 S("w-silent", "2026-12-26", "19:00", "Space is completely *silent*",
  "In space, no one can hear an explosion 🔇 #space",
  "Sound needs a medium like air or water to travel. Space is almost empty, so sound waves can't travel through it. Source: NASA. Images: NASA, NASA/SDO. #space #science #shorts",
  ["space", "sound", "physics", "space facts", "shorts", "the why loop"], [
  L("If a star exploded nearby, you wouldn't hear a thing.", V("sun_eruption", SDO)),
  L("Sound is a vibration that travels by making air molecules bump into each other.", I("molecules")),
  L("Space is almost completely empty, with nothing to carry the vibration.", P(BM)),
  L("So the biggest explosions in the universe make no sound at all.", V("sun_flare", SDO)),
  L("Astronauts on a spacewalk talk to each other by radio.", V("iss_worker")),
  L("Radio is light, not sound, so it can cross empty space.", V("iss_earth")),
  L("Inside the space station, it's noisy, because it's full of air.", V("iss_astronaut")),
  L("Fans and pumps run all the time.", V("iss_astronaut")),
  L("So next time a movie shows a loud space battle, remember:", V("sun_eruption", SDO))]),
]

for s in shorts:
    json.dump(s, open(os.path.join(D, s["id"] + ".json"), "w"), indent=1, ensure_ascii=False)
json.dump([{k: s[k] for k in ("id", "date", "slot", "yt", "desc", "tags")} for s in shorts],
          open(os.path.join(D, "w52-index.json"), "w"), indent=1, ensure_ascii=False)
print("wrote", len(shorts))
