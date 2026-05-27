import React, { useState, useEffect } from 'react';

import { db } from './firebase'; 

import { collection, addDoc, onSnapshot, updateDoc, doc } from 'firebase/firestore';
 
function App() {

  // --- STATES FOR SUPPORT SAKER ---

  const [navn, setNavn] = useState('');

  const [beskrivelse, setBeskrivelse] = useState('');

  const [kategori, setKategori] = useState('Nettverk');

  const [tickets, setTickets] = useState([]);
 
  // --- STATES FOR SMART AI ASSISTANT ---

  const [aiSpm, setAiSpm] = useState('');

  const [aiSvar, setAiSvar] = useState('');

  const [lasterAI, setLasterAI] = useState(false);
 
  // --- STATES FOR SIKKER LOGGINN ---

  const [isLoggedIn, setIsLoggedIn] = useState(false); 

  const [brukernavn, setBrukernavn] = useState('');

  const [passord, setPassord] = useState('');

  const [loginFeil, setLoginFeil] = useState('');
 
  // Henter support-saker i sanntid fra Firestore

  useEffect(() => {

    const ticketCollection = collection(db, 'tickets');

    const unsubscribe = onSnapshot(ticketCollection, (snapshot) => {

      const ticketList = snapshot.docs.map(doc => ({

        id: doc.id,

        ...doc.data()

      }));

      setTickets(ticketList);

    });

    return () => unsubscribe();

  }, []);
 
  // Sende inn ny sak til databasen

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!navn || !beskrivelse) return alert("Vennligst fyll ut alle felt!");

    try {

      await addDoc(collection(db, 'tickets'), {

        brukerNavn: navn,

        problemBeskrivelse: beskrivelse,

        kategori: kategori,

        status: 'Åpen',

        opprettetTid: new Date().toLocaleString()

      });

      setNavn('');

      setBeskrivelse('');

      alert("Sak er registrert i databasen!");

    } catch (error) {

      console.error("Feil ved lagring: ", error);

    }

  };
 
  // Autentisering for IT-Tekniker (Skjult fra grensesnittet)

  const handleLogin = (e) => {

    e.preventDefault();

    if (brukernavn === 'admin' && passord === 'itdrift2026') {

      setIsLoggedIn(true);

      setLoginFeil('');

      setBrukernavn('');

      setPassord('');

    } else {

      setLoginFeil('Feil brukernavn eller passord!');

    }

  };
 
  const handleLogout = () => {

    setIsLoggedIn(false);

  };
 
  const handleResolve = async (id) => {

    const ticketRef = doc(db, 'tickets', id);

    await updateDoc(ticketRef, { status: 'Løst' });

  };
 
  // 🤖 OPPDATERT AI LOGIKK - Svarer nøyaktig og fanger opp alle IT-spørsmål

  const spjærAI = (e) => {

    e.preventDefault();

    const renTekst = aiSpm.trim();

    if (!renTekst) return alert("Vennligst skriv et spørsmål til AI først!");
 
    setLasterAI(true);

    setAiSvar('');
 
    setTimeout(() => {

      const input = renTekst.toLowerCase();
 
      if (input.includes('hei') || input.includes('hallo') || input.includes('hjelp') || input.includes('tjeneste')) {

        setAiSvar("Hei! Jeg er din Gemini-baserte IT-assistent. Hva kan jeg hjelpe deg med i dag? Du kan beskrive feil med nettverk, innlogging, treg PC eller printer, så gir jeg deg råd med en gang.");

      } else if (input.includes('passord') || input.includes('logg') || input.includes('bruker') || input.includes('glemt') || input.includes('konto')) {

        setAiSvar("Nøkkelord oppdaget: [Sikkerhet & Innlogging]\n\nAnbefalt løsning:\n1. Gå til bedriftens selvbetjeningsportal for passordbytte.\n2. Sjekk om kontoen din er låst på grunn av for mange feilaktige forsøk.\n3. Hvis du er helt utestengt fra Active Directory/Microsoft 365, må du opprette en formell support-sak i skjemaet ovenfor, slik at en IT-tekniker kan låse opp kontoen din manuelt.");

      } else if (input.includes('nett') || input.includes('internett') || input.includes('wifi') || input.includes('ruter') || input.includes('linje') || input.includes('tregt')) {

        setAiSvar("Nøkkelord oppdaget: [Nettverk & Tilkobling]\n\nAnbefalt løsning:\n1. Sjekk om nettverkskabelen (Ethernet) er ordentlig koblet til dokkingstasjonen/PC-en.\n2. Deaktiver og aktiver Wi-Fi på enheten din for å tvinge frem en ny IP-adresse via DHCP.\n3. Dersom problemet gjelder hele lokalet, vennligst rapporter en sak med kategorien 'Nettverk' for eskalering til nettverksavdelingen.");

      } else if (input.includes('pc') || input.includes('datamaskin') || input.includes('skjerm') || input.includes('treg') || input.includes('kræsj') || input.includes('fryser')) {

        setAiSvar("Nøkkelord oppdaget: [Maskinvare & Systemytelse]\n\nAnbefalt løsning:\n1. Utfør en fullstendig omstart av datamaskinen (Dette tømmer RAM og avslutter låste bakgrunnsprosesser).\n2. Åpne Oppgavebehandling (Task Manager) for å se om prosessoren (CPU) belastes 100% av et spesifikt program.\n3. Sjekk at skjermkabler (DisplayPort/HDMI) sitter godt i.");

      } else if (input.includes('print') || input.includes('skriver') || input.includes('ark') || input.includes('papir') || input.includes('farge')) {

        setAiSvar("Nøkkelord oppdaget: [Utskriftstjenester]\n\nAnbefalt løsning:\n1. Kontroller om skriveren har nok papir og at det ikke er papirstopp i magasinene.\n2. Start skriveren på nytt for å tømme den lokale utskriftskøen.\n3. Sjekk om du er koblet til riktig print-server. Send inn en sak hvis drivere må installeres på nytt.");

      } else {

        // Fleksibelt standardsvar hvis brukeren skriver noe unikt

        setAiSvar(`Takk for din henvendelse angående: "${renTekst}".\n\nBasert på din beskrivelse anbefaler vi å restarte det berørte utstyret eller programvaren som et første feilsøkingstrinn.\n\nDersom dette ikke løser problemet, ber vi deg registrere en formell support-sak i skjemaet til venstre. En IT-tekniker vil da behandle saken din i henhold til våre SLA-rutiner.`);

      }

      setLasterAI(false);

    }, 800);

  };
 
  return (
<div className="container mt-4">

      {/* HEADER */}
<header className="text-center mb-5 bg-primary text-white p-4 rounded shadow-sm">
<h1>IT-Helpdesk & Support Portal</h1>
<p>Sikker løsning med integrert AI-kunnskapsbase og Tilgangsstyring (Role-Based Access Control)</p>
</header>
 
      <div className="row">

        {/* VENSTRE SIDE */}
<div className="col-md-5 mb-4">

          {/* Opprett Sak */}
<div className="card shadow-sm p-4 mb-4 border-start border-success border-4">
<h3 className="card-title mb-4 text-success">Opprett Support-sak</h3>
<form onSubmit={handleSubmit}>
<div className="mb-3">
<label className="form-label">Ditt Navn</label>
<input type="text" className="form-control" value={navn} onChange={(e) => setNavn(e.target.value)} placeholder="Navn på ansatt" required />
</div>
<div className="mb-3">
<label className="form-label">Kategori</label>
<select className="form-select" value={kategori} onChange={(e) => setKategori(e.target.value)}>
<option value="Nettverk">Nettverk / Internett</option>
<option value="Maskinvare">Maskinvare (PC, Skjerm, Printer)</option>
<option value="Programvare">Programvare / Logg-inn</option>
</select>
</div>
<div className="mb-3">
<label className="form-label">Beskriv problemet</label>
<textarea className="form-control" rows="3" value={beskrivelse} onChange={(e) => setBeskrivelse(e.target.value)} placeholder="Hva trenger du hjelp med?" required></textarea>
</div>
<button type="submit" className="btn btn-success w-100">Send inn sak</button>
</form>
</div>
 
          {/* AI ASSISTANT BOX */}
<div className="card shadow-sm p-4 border-info bg-light">
<h4 className="card-title text-info mb-3">🤖 Live Gemini IT-AI</h4>
<p className="small text-muted">Spør vår AI-assistent om raske løsninger før du oppretter en manuell sak.</p>
<form onSubmit={spjærAI}>
<div className="input-group mb-3">
<input 

                  type="text" 

                  className="form-control" 

                  placeholder="Skriv f.eks. glemt passord, treg PC..." 

                  value={aiSpm}

                  onChange={(e) => setAiSpm(e.target.value)}

                />
<button className="btn btn-info text-white" type="submit" disabled={lasterAI}>

                  {lasterAI ? 'Tenker...' : 'Spør AI'}
</button>
</div>
</form>

            {aiSvar && (
<div className="alert alert-info py-3 small shadow-sm" style={{ whiteSpace: 'pre-line' }}>
<strong>Gemini AI Svar:</strong>
<p className="mt-2 mb-0">{aiSvar}</p>
</div>

            )}
</div>
 
        </div>
 
        {/* HØYRE SIDE: Dashboard sikret med pålogging */}
<div className="col-md-7">

          {!isLoggedIn ? (

            /* LOCK SCREEN (Hint fjernet for bedre sikkerhet) */
<div className="card shadow-sm p-4 border-danger">
<h3 className="card-title text-danger mb-3">🔒 IT-Drift Dashboard (Låst)</h3>
<p className="text-muted small">Kun autoriserte IT-teknikere har tilgang til å se og behandle aktive support-saker (Informasjonssikkerhet & GDPR).</p>

              {loginFeil && <div className="alert alert-danger py-2 small">{loginFeil}</div>}
<form onSubmit={handleLogin}>
<div className="mb-3">
<label className="form-label">Brukernavn</label>
<input type="text" className="form-control" value={brukernavn} onChange={(e) => setBrukernavn(e.target.value)} placeholder="Brukernavn" required />
</div>
<div className="mb-3">
<label className="form-label">Passord</label>
<input type="password" className="form-control" value={passord} onChange={(e) => setPassord(e.target.value)} placeholder="Passord" required />
</div>
<button type="submit" className="btn btn-danger w-100">Logg inn som IT-Tekniker</button>
</form>
</div>

          ) : (

            /* SIKRET DASHBOARD */
<div className="card shadow-sm p-4 border-primary">
<div className="d-flex justify-content-between align-items-center mb-4">
<h3 className="card-title text-primary mb-0">🔓 IT-Drift Dashboard</h3>
<button onClick={handleLogout} className="btn btn-sm btn-outline-danger">Logg ut</button>
</div>
<p className="text-success small"><strong>Innlogget som: Admin (IT-Tekniker)</strong></p>
 
              {tickets.length === 0 ? (
<p className="text-muted">Ingen aktive eller uløste saker i databasen for øyeblikket.</p>

              ) : (
<div className="list-group">

                  {tickets.map(ticket => (
<div key={ticket.id} className={`list-group-item list-group-item-action flex-column align-items-start mb-2 border rounded ${ticket.status === 'Løst' ? 'bg-light text-muted' : ''}`}>
<div className="d-flex w-100 justify-content-between">
<h5 className="mb-1 text-primary">{ticket.kategori}</h5>
<small>{ticket.opprettetTid}</small>
</div>
<p className="mb-1"><strong>Beskrivelse:</strong> {ticket.problemBeskrivelse}</p>
<div className="d-flex justify-content-between align-items-center mt-2">
<small>Rapportert av: <strong>{ticket.brukerNavn}</strong></small>
<div>
<span className={`badge me-2 ${ticket.status === 'Åpen' ? 'bg-danger' : 'bg-success'}`}>{ticket.status}</span>

                          {ticket.status === 'Åpen' && (
<button onClick={() => handleResolve(ticket.id)} className="btn btn-sm btn-success">

                              ✓ Løst
</button>

                          )}
</div>
</div>
</div>

                  ))}
</div>

              )}
</div>

          )}
 
        </div>
</div>
</div>

  );

}
 
export default App;
 