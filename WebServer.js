const http = require("http");

const motoGP = [
  {
    circuit: "Losail",
    location: "Qatar",
    winner: {
      firstName: "Andrea",
      lastName: "Dovizioso",
      country: "Italy",
    },
  },
  {
    circuit: "Autodromo",
    location: "Argentina",
    winner: {
      firstName: "Cal",
      lastName: "Crutchlow",
      country: "UK",
    },
  },
  {
    circuit: "De Jerez",
    location: "Spain",
    winner: {
      firstName: "Valentino",
      lastName: "Rossi",
      country: "Italy",
    },
  },
  {
    circuit: "Mugello",
    location: "Italy",
    winner: {
      firstName: "Andrea",
      lastName: "Dovizioso",
      country: "Italy",
    },
  },
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/") {
    // Tampilkan seluruh data
    res.writeHead(200);
    res.end(JSON.stringify(motoGP, null, 2));
  } 
  else if (req.url === "/country") {
    // Kelompokkan berdasarkan negara
    const group = {};

    for (let i = 0; i < motoGP.length; i++) {
      const c = motoGP[i].winner.country;
      const name = motoGP[i].winner.firstName + " " + motoGP[i].winner.lastName;

      if (!group[c]) {
        group[c] = [];
      }
      group[c].push(name);
    }

    res.writeHead(200);
    res.end(JSON.stringify(group, null, 2));
  } 
  else if (req.url === "/name") {
    // Kelompokkan berdasarkan nama pemenang
    const group = {};

    for (let i = 0; i < motoGP.length; i++) {
      const name = motoGP[i].winner.firstName + " " + motoGP[i].winner.lastName;
      const circuit = motoGP[i].circuit;

      if (!group[name]) {
        group[name] = [];
      }
      group[name].push(circuit);
    }

    res.writeHead(200);
    res.end(JSON.stringify(group, null, 2));
  } 
  else {
    // Jika URL tidak sesuai
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("Bad Request");
  }
});

server.listen(8000, () => {
  console.log("Server berjalan di http://localhost:8000");
});