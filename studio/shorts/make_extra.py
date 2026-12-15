"""Third daily Short (19:00) for Dec 16-20: space topics, which perform best."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
P = lambda f, c="NASA": {"photo": f"photos/{f}", "credit": c}
V = lambda f, c="NASA": {"clip": f"clips/{f}.mp4", "credit": c}
I = lambda n: {"illus": n}
BM = "GSFC_20171208_Archive_e001386.jpg"
SDO = "NASA/SDO"

def L(text, visual, big=None):
    d = {"text": text, "visual": visual}
    if big: d["big"] = big
    return d

shorts = [
 dict(id="x-sun-mass", date="2026-12-16", slot="19:00", title="The Sun is *99.8%* of the Solar System",
  yt="The Sun is 99.8% of the whole Solar System ☀️ #space", lines=[
  L("The Sun is almost the entire Solar System.", V("sun_full", SDO)),
  L("Add up every planet, moon, asteroid and comet.", P(BM)),
  L("Then weigh it all against the Sun.", V("sun_surface", SDO)),
  L("The Sun holds about ninety-nine point eight percent of all the mass.", V("sun_full", SDO), "99.8%"),
  L("Jupiter takes most of what's left.", V("sun_prom", SDO)),
  L("And Earth? A tiny crumb.", P(BM)),
  L("About three hundred and thirty thousand Earths would match the Sun's mass.", V("sun_eruption", SDO), "330,000"),
  L("That's why everything orbits it, and not the other way round.", V("sun_full", SDO)),
  L("So next time you look at a map of the planets, remember:", V("sun_loops", SDO))]),
 dict(id="x-moon-drift", date="2026-12-17", slot="19:00", title="The Moon is *escaping* from Earth",
  yt="The Moon is slowly escaping from Earth 🌕 #space", lines=[
  L("The Moon is slowly drifting away from Earth.", P("as11-40-5874.jpg")),
  L("About three point eight centimetres every year.", P("KSC-AS-11-40-5902.jpg"), "3.8 cm"),
  L("Roughly as fast as your fingernails grow.", P("as11-40-5874.jpg")),
  L("We know because Apollo astronauts left mirrors on the surface.", P("6901250.jpg")),
  L("Scientists still fire lasers at them and time the echo.", P("as11-40-5874.jpg")),
  L("The cause is the tides: they act like a brake on Earth's spin.", P(BM)),
  L("That energy pushes the Moon into a wider orbit, and makes our days longer.", P("KSC-AS-11-40-5902.jpg")),
  L("Hundreds of millions of years ago, a day lasted only about twenty-two hours.", P(BM), "22 h"),
  L("So enjoy every full moon, because", P("as11-40-5874.jpg"))]),
 dict(id="x-earth-speed", date="2026-12-18", slot="19:00", title="You're moving at *107,000 km/h* right now",
  yt="You're moving at 107,000 km/h right now 🌍 #space", lines=[
  L("Sitting still? You're actually flying through space.", V("earth_globe")),
  L("Earth spins at about one thousand six hundred and seventy kilometres per hour at the equator.", V("earth_globe"), "1,670 km/h"),
  L("Faster than a passenger jet.", V("earth_lights")),
  L("And it races around the Sun at about one hundred and seven thousand kilometres per hour.", V("sun_surface", SDO), "107,000 km/h"),
  L("That's about thirty kilometres every single second.", V("sun_full", SDO), "30 km/s"),
  L("So why don't you feel any of it?", P(BM)),
  L("Because the speed is smooth and steady, and you only feel changes in speed.", V("earth_globe")),
  L("Like a calm flight, where a drink sits still on the tray.", V("iss_earth")),
  L("So the next time you sit down to relax, remember:", P(BM))]),
 dict(id="x-iss-falling", date="2026-12-19", slot="19:00", title="Astronauts aren't weightless. They're *falling*",
  yt="Astronauts aren't weightless. They're falling 🧑‍🚀 #space", lines=[
  L("Astronauts don't float because there's no gravity.", V("iss_astronaut")),
  L("At the space station, gravity is still about ninety percent as strong as on the ground.", V("iss_earth"), "90%"),
  L("They float because they are constantly falling.", V("iss_worker")),
  L("The station moves sideways at about twenty-eight thousand kilometres per hour.", V("iss_earth"), "28,000 km/h"),
  L("So as it falls toward Earth, the ground curves away beneath it.", I("orbits")),
  L("It keeps falling, and keeps missing.", V("earth_globe")),
  L("That's what an orbit is.", I("orbits")),
  L("Everyone inside falls at the same rate, so they seem to float.", V("iss_astronaut")),
  L("So next time you see someone floating in space, remember:", V("iss_worker"))]),
 dict(id="x-sun-light", date="2026-12-20", slot="19:00", title="Sunlight is *thousands of years* old",
  yt="The sunlight on your skin is thousands of years old ☀️ #space", lines=[
  L("The light hitting your skin started its journey thousands of years ago.", V("sun_closeup", SDO)),
  L("It's made by fusion, deep in the Sun's core.", I("sunlayers")),
  L("But the inside of the Sun is so dense that light can't fly straight.", I("sunlayers")),
  L("It gets absorbed and re-emitted, bouncing in random directions.", V("sun_surface", SDO)),
  L("Escaping can take tens of thousands of years, possibly over a hundred thousand.", V("sun_full", SDO), "100,000 yrs"),
  L("Then, once it reaches the surface, it crosses space to Earth in just eight minutes.", P(BM), "8 min"),
  L("A trip older than human history, with a sprint at the very end.", V("sun_prom", SDO)),
  L("Light from the Sun's core today will reach us in the far future.", V("sun_loops", SDO)),
  L("So next time you're out in the sunshine, remember:", V("sun_closeup", SDO))]),
]

for s in shorts:
    json.dump(s, open(os.path.join(D, s["id"] + ".json"), "w"), indent=1, ensure_ascii=False)
print("wrote", len(shorts))
