import Grid from "@mui/material/Grid";
import Item from "./assets/card";
import yamal from "./assets/yamal.jpg";
import mbappe from "./assets/mbappe.jpg";
import julian from "./assets/julian.jpeg";
import pedri from "./assets/pedri.jpg";

function App() {
  return (
    <Grid container spacing={2}>

      <Grid item xs={12} md={6} xl={3}>
        <Item
          imatge={yamal}
          titol="Yamal"
          text="Jugador"
          boto1="Info"
          link1="#"
          boto2="Stats"
          link2="#"
        />
      </Grid>

      <Grid item xs={12} md={6} xl={3}>
        <Item
          imatge={mbappe}
          titol="Mbappe"
          text="Jugador"
          boto1="Info"
          link1="#"
          boto2="Stats"
          link2="#"
        />
      </Grid>

      <Grid item xs={12} md={6} xl={3}>
        <Item
          imatge={julian}
          titol="Julian"
          text="Jugador"
          boto1="Info"
          link1="#"
          boto2="Stats"
          link2="#"
        />
      </Grid>

      <Grid item xs={12} md={6} xl={3}>
        <Item
          imatge={pedri}
          titol="Pedri"
          text="Jugador"
          boto1="Info"
          link1="#"
          boto2="Stats"
          link2="#"
        />
      </Grid>

    </Grid>
  );
}

export default App;