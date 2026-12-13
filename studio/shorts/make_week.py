"""Writes the Short v3 scripts for Dec 14-20 (12:00 new topics, 18:00 rewritten topics)."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
P = lambda f, c="NASA": {"photo": f"photos/{f}", "credit": c}
V = lambda f, c="NASA": {"clip": f"clips/{f}.mp4", "credit": c}
I = lambda n: {"illus": n}
BM = "GSFC_20171208_Archive_e001386.jpg"
SDO = "NASA/SDO"
HUB = "NASA/ESA/Hubble"
MARS = "NASA/JPL-Caltech/MSSS"

def L(text, visual, big=None):
    d = {"text": text, "visual": visual}
    if big: d["big"] = big
    return d

shorts = [
 # ---------- 18:00 (topics of the long videos) ----------
 dict(id="s-sky-blue", date="2026-12-14", slot="18:00", title="The sky isn't blue for the reason you *think*",
  yt="The sky isn't blue for the reason you think 🤯 #science", lines=[
  L("The sky is not blue because it reflects the ocean.", P(BM)),
  L("It's blue even over the middle of a desert.", P("iss061e123824.jpg")),
  L("Sunlight is actually every colour mixed together.", I("prism")),
  L("When it hits our air, tiny molecules bounce it around.", I("scatter")),
  L("But they bounce blue light about five times more than red.", P("iss067e141216.jpg"), "5x"),
  L("So blue light reaches your eyes from every direction.", P("iss067e141216.jpg")),
  L("At sunset, the light crosses so much air that the blue gets scattered away.", P("sts052-15-007.jpg")),
  L("Leaving only the reds and oranges.", P("iss072e487315.jpg")),
  L("So next time someone tells you it's the ocean, remember:", P("iss071e449837.jpg"))]),
 dict(id="s-mars", date="2026-12-15", slot="18:00", title="Mars has *blue* sunsets",
  yt="Mars has BLUE sunsets. Here's why 🔴🔵 #space", lines=[
  L("On Mars, sunsets are blue.", P("PIA07997.jpg", "NASA/JPL/Texas A&M/Cornell")),
  L("And the daytime sky? Orange.", P("PIA19808.jpg", MARS)),
  L("It's the exact opposite of Earth.", P(BM)),
  L("Mars has almost no air, but its sky is full of fine red dust.", P("PIA02000.jpg", "NASA/JPL/MSSS")),
  L("That dust is basically rust.", P("PIA02000.jpg", "NASA/JPL/MSSS"), "RUST"),
  L("It spreads orange light across the whole sky.", I("marsdust")),
  L("But it pushes blue light forward, along the Sun's path.", P("PIA19400.jpg", MARS)),
  L("NASA rovers have photographed it many times.", P("PIA19808.jpg", MARS)),
  L("So if you ever watch the Sun go down there, remember:", P("PIA07997.jpg", "NASA/JPL/Texas A&M/Cornell"))]),
 dict(id="s-ocean", date="2026-12-16", slot="18:00", title="Rivers are fresh. So why is the ocean *salty*?",
  yt="Rivers are fresh. So why is the ocean salty? 🌊 #science", lines=[
  L("Rivers are fresh water, and they pour into the ocean every day.", P("iss009e15488.jpg")),
  L("So why is the sea salty?", P("iss071e449837.jpg")),
  L("Rain slowly dissolves tiny amounts of minerals out of rocks.", P("iss073e0420598.jpg")),
  L("Rivers carry that salt down to the sea.", I("cycle")),
  L("Then the Sun evaporates the water, but the salt can't evaporate.", V("earth_hurricane")),
  L("So it stays behind, for hundreds of millions of years.", P(BM)),
  L("Spread over all the land on Earth, that salt would be over one hundred and fifty metres deep.", P(BM), "150 m"),
  L("And the Dead Sea is almost ten times saltier than the ocean.", P("iss073e0425936.jpg"), "10x"),
  L("Rivers bring salt in, but only water gets out.", P("iss071e449837.jpg"))]),
 dict(id="s-ice", date="2026-12-17", slot="18:00", title="Ice *shouldn't* float",
  yt="Ice shouldn't float. Here's why it does 🧊 #science", lines=[
  L("Almost every solid sinks in its own liquid.", P("GSFC_20171208_Archive_e001605.jpg")),
  L("But ice floats. Here's why.", P("GSFC_20171208_Archive_e001527.jpg")),
  L("When water freezes, it expands by about nine percent.", P("GSFC_20171208_Archive_e000909.jpg"), "+9%"),
  L("Its molecules lock into an open pattern of hexagons.", I("lattice")),
  L("Full of empty space, so ice is lighter than water.", I("h2o")),
  L("That's why about ninety percent of an iceberg hides underwater.", P("GSFC_20171208_Archive_e001605.jpg"), "90%"),
  L("And why lakes freeze from the top down.", P("GSFC_20171208_Archive_e001527.jpg")),
  L("The ice works like a lid, keeping the water below liquid for fish.", P("GSFC_20171208_Archive_e000909.jpg")),
  L("If ice sank, lakes could freeze solid, because", P("GSFC_20171208_Archive_e001605.jpg"))]),
 dict(id="s-microwave", date="2026-12-18", slot="18:00", title="Your microwave makes water *dance*",
  yt="Your microwave spins water 2.45 billion times a second ⚡ #science", lines=[
  L("Your microwave shakes water molecules billions of times a second.", I("dipoles")),
  L("Each water molecule has a slightly negative end and a slightly positive end.", I("h2o")),
  L("The oven fills with a field that flips two point four five billion times a second.", I("dipoles"), "2.45 GHz"),
  L("The molecules twist to follow it, again and again.", I("dipoles")),
  L("They bump into their neighbours, and all that motion becomes heat.", I("h2o")),
  L("And no, it doesn't cook from the inside out.", I("dipoles"), "MYTH"),
  L("The outer layers heat first, then the heat spreads inward.", I("h2o")),
  L("Frozen food heats badly, because ice locks the molecules in place.", I("lattice")),
  L("So every time you heat up leftovers, remember:", I("dipoles"))]),
 dict(id="s-gps", date="2026-12-19", slot="18:00", title="GPS only works because *Einstein* was right",
  yt="GPS only works because Einstein was right 🛰️ #science", lines=[
  L("GPS only works because Einstein was right.", V("earth_orbits")),
  L("About thirty GPS satellites circle Earth, twenty thousand kilometres up.", I("orbits")),
  L("Each one carries atomic clocks and broadcasts the exact time.", P("PIA24573.jpg", "NASA/JPL-Caltech")),
  L("Your phone measures how long each signal takes to arrive.", I("trilat")),
  L("And turns those tiny delays into your exact position.", P("GSFC_20171208_Archive_e001586.jpg")),
  L("But up there, time runs faster.", I("clocks")),
  L("Satellite clocks gain about thirty-eight microseconds every day.", I("clocks"), "+38 µs"),
  L("Without correcting for it, GPS would drift by kilometres every day.", V("earth_lights")),
  L("So the blue dot on your map is proof that", V("iss_earth"))]),
 dict(id="s-atoms", date="2026-12-20", slot="18:00", title="You are made of *7 octillion* atoms",
  yt="You are made of 7 octillion atoms ✨ #science", lines=[
  L("You are made of about seven octillion atoms.", P("GSFC_20171208_Archive_e000842.jpg", HUB)),
  L("That's a seven followed by twenty-seven zeros.", P("GSFC_20171208_Archive_e000842.jpg", HUB), "27 zeros"),
  L("Counting them one per second would take sixteen billion times the age of the universe.", P("GSFC_20171208_Archive_e002074.jpg", HUB)),
  L("About six in every ten of them are hydrogen.", I("composition")),
  L("And that hydrogen was made just after the Big Bang.", P("GSFC_20171208_Archive_e002074.jpg", HUB)),
  L("The carbon and oxygen in you were forged inside ancient stars.", V("sun_eruption", SDO)),
  L("Then scattered across space when those stars died.", P("GSFC_20171208_Archive_e000842.jpg", HUB)),
  L("You're not just in the universe. You're made of it.", P(BM)),
  L("Which means, right now,", V("sun_full", SDO))]),
 # ---------- 12:00 (new topics) ----------
 dict(id="n-venus", date="2026-12-14", slot="12:00", title="A day on Venus is longer than its *year*",
  yt="A day on Venus is longer than its year 🪐 #space", lines=[
  L("A day on Venus is longer than its year.", P("PIA00271.jpg", "NASA/JPL")),
  L("Venus spins incredibly slowly.", P("PIA00271.jpg", "NASA/JPL")),
  L("One full turn takes two hundred and forty-three Earth days.", P("PIA00271.jpg", "NASA/JPL"), "243 days"),
  L("But one trip around the Sun takes only two hundred and twenty-five.", V("sun_full", SDO), "225 days"),
  L("And it spins backwards, compared to most planets.", P("PIA00271.jpg", "NASA/JPL")),
  L("So on Venus, the Sun rises in the west and sets in the east.", P("iss072e487315.jpg")),
  L("It's also the hottest planet, around four hundred and sixty-five degrees Celsius.", V("sun_eruption", SDO), "465°C"),
  L("Hot enough to melt lead.", P("PIA00271.jpg", "NASA/JPL")),
  L("So if you ever moved there, remember:", P("PIA00271.jpg", "NASA/JPL"))]),
 dict(id="n-sun-size", date="2026-12-15", slot="12:00", title="1.3 million Earths fit inside the *Sun*",
  yt="1.3 million Earths fit inside the Sun ☀️ #space", lines=[
  L("You could fit about one point three million Earths inside the Sun.", V("sun_full", SDO), "1.3M"),
  L("It's about one hundred and nine times wider than our planet.", P(BM), "109x"),
  L("And it holds over ninety-nine point eight percent of all the mass in the solar system.", V("sun_surface", SDO), "99.8%"),
  L("Every planet, moon and asteroid is basically the leftovers.", P("PIA02000.jpg", "NASA/JPL/MSSS")),
  L("Its light takes about eight minutes to reach us.", P("iss072e487315.jpg")),
  L("So you always see the Sun as it was eight minutes ago.", V("sun_flare", SDO)),
  L("And yet, it's a pretty average star.", P("GSFC_20171208_Archive_e000842.jpg", HUB)),
  L("The biggest known stars could hold billions of Suns.", P("GSFC_20171208_Archive_e002074.jpg", HUB)),
  L("Which makes it even crazier that", V("sun_eruption", SDO))]),
 dict(id="n-astronaut", date="2026-12-16", slot="12:00", title="Astronauts get *taller* in space",
  yt="Astronauts get TALLER in space 🧑‍🚀 #space", lines=[
  L("Astronauts grow taller in space.", V("iss_astronaut")),
  L("Up to about three percent of their height.", V("iss_worker"), "+3%"),
  L("On Earth, gravity squeezes your spine all day long.", P(BM)),
  L("In orbit, the discs between the vertebrae relax and expand.", V("iss_earth")),
  L("That can add up to about five centimetres.", V("iss_astronaut"), "+5 cm"),
  L("But it doesn't last.", V("iss_worker")),
  L("Back on Earth, gravity squeezes them back to their normal height.", P("iss071e449837.jpg")),
  L("And many get back pain while their spine readjusts.", V("iss_earth")),
  L("So the next time you feel short, remember:", V("iss_astronaut"))]),
 dict(id="n-trees", date="2026-12-17", slot="12:00", title="Earth has more *trees* than our galaxy has stars",
  yt="Earth has more TREES than the Milky Way has stars 🌳 #science", lines=[
  L("There are more trees on Earth than stars in the Milky Way.", P("iss009e15488.jpg")),
  L("Scientists estimate there are about three trillion trees.", P("iss073e0420598.jpg")),
  L("Our galaxy has somewhere between one hundred and four hundred billion stars.", P("GSFC_20171208_Archive_e000842.jpg", HUB)),
  L("So Earth wins, by a lot.", P(BM)),
  L("That's almost four hundred trees for every person alive.", P("iss009e15488.jpg"), "~400"),
  L("But humans have cut down nearly half of all trees since farming began.", P("iss073e0420598.jpg"), "~46%"),
  L("And around fifteen billion more are cut down every year.", V("earth_hurricane")),
  L("Satellites now help scientists measure forests from orbit.", V("earth_orbits")),
  L("So next time you look up at the night sky, remember:", P("GSFC_20171208_Archive_e002074.jpg", HUB))]),
 dict(id="n-iss", date="2026-12-18", slot="12:00", title="Astronauts see *16 sunrises* a day",
  yt="Astronauts see 16 sunrises every day 🌅 #space", lines=[
  L("Astronauts on the space station see about sixteen sunrises every day.", P("iss072e487315.jpg")),
  L("The station circles Earth about every ninety minutes.", V("iss_earth"), "90 min"),
  L("Moving at around twenty-eight thousand kilometres per hour.", V("earth_lights"), "28,000"),
  L("That's nearly eight kilometres every second.", P("iss071e439624.jpg"), "8 km/s"),
  L("So a sunrise or a sunset comes around every forty-five minutes.", P("iss071e439624.jpg")),
  L("To stay healthy, the crew follows a schedule set by a clock back on Earth.", V("iss_astronaut")),
  L("They sleep in tiny cabins, strapped in so they don't float away.", V("iss_worker")),
  L("Meanwhile, outside, day and night keep flipping.", V("earth_lights")),
  L("So the next time you watch a single sunrise, remember:", P("iss072e487315.jpg"))]),
 dict(id="n-footprints", date="2026-12-19", slot="12:00", title="Footprints on the Moon could last *millions* of years",
  yt="Footprints on the Moon could last millions of years 👣 #space", lines=[
  L("The footprints on the Moon could last for millions of years.", P("6901250.jpg")),
  L("This is Buzz Aldrin's bootprint, from nineteen sixty-nine.", P("6901250.jpg"), "1969"),
  L("On Earth, wind and rain would erase it in days.", P(BM)),
  L("But the Moon has almost no air. No wind, no rain.", P("as11-40-5874.jpg")),
  L("Nothing blows the dust away.", P("KSC-AS-11-40-5902.jpg")),
  L("The only threat is tiny meteorites, and they work incredibly slowly.", P("6901250.jpg")),
  L("Twelve astronauts walked on the Moon, between nineteen sixty-nine and nineteen seventy-two.", P("as11-40-5874.jpg"), "12"),
  L("And their footprints are most likely still there right now.", P("KSC-AS-11-40-5902.jpg")),
  L("Which means, long after we're gone,", P("6901250.jpg"))]),
 dict(id="n-sunlight", date="2026-12-20", slot="12:00", title="You see the Sun *8 minutes* in the past",
  yt="You always see the Sun 8 minutes in the past ⏳ #space", lines=[
  L("Every time you see the Sun, you're looking eight minutes into the past.", V("sun_full", SDO), "8 min"),
  L("Light is the fastest thing there is, about three hundred thousand kilometres per second.", P("iss072e487315.jpg")),
  L("But the Sun is about one hundred and fifty million kilometres away.", P(BM), "150M km"),
  L("So its light needs about eight minutes and twenty seconds to reach you.", V("sun_surface", SDO)),
  L("If the Sun vanished right now, it would keep shining in your sky for eight more minutes.", V("sun_eruption", SDO)),
  L("Starlight is even older.", P("GSFC_20171208_Archive_e000842.jpg", HUB)),
  L("Some stars you see at night sent their light thousands of years ago.", P("GSFC_20171208_Archive_e002074.jpg", HUB)),
  L("Look up, and you're looking back in time.", P("iss067e141216.jpg")),
  L("Which means, right now,", V("sun_flare", SDO))]),
]
for s in shorts:
    json.dump(s, open(os.path.join(D, s["id"] + ".json"), "w"), ensure_ascii=False, indent=1)
json.dump([{k: s[k] for k in ("id", "date", "slot", "title", "yt")} for s in shorts], open(os.path.join(D, "week-index.json"), "w"), ensure_ascii=False, indent=1)
print(len(shorts), "shorts written")
