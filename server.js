const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs').promises;
const { v4: uuidv4 } = require('uuid');
const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Chemin pour les données
const DATA_DIR = path.join(__dirname, 'data');
const STUDENTS_FILE = path.join(DATA_DIR, 'students.json');
const ATTENDANCE_FILE = path.join(DATA_DIR, 'attendance.json');

// Créer le dossier data s'il n'existe pas
async function ensureDataDirectory() {
    try {
        await fs.mkdir(DATA_DIR, { recursive: true });
        
        // Initialiser le fichier des étudiants s'il n'existe pas
        try {
            await fs.access(STUDENTS_FILE);
        } catch {
            const initialStudents = [
                { id: 1, nom: "RANDRIAMAROJAONA", prenom: "Fenotiana", groupe: "GROUPE N° 1" },
                { id: 2, nom: "ASANDRATRINIAVO", prenom: "Mialitsoa Fanantenana Tiffanie", groupe: "GROUPE N° 1" },
                { id: 3, nom: "RANDRIANARISOA", prenom: "Michael Jonathan Champagnat", groupe: "GROUPE N° 1" },
                { id: 4, nom: "RALISON", prenom: "Andrianina Robert", groupe: "GROUPE N° 1" },
                { id: 5, nom: "RABENJARISOA", prenom: "Faniriniaina Cynthia", groupe: "GROUPE N° 1" },
                { id: 6, nom: "RAZAFINDRAIBE", prenom: "Itokiana Maminiaina André", groupe: "GROUPE N° 1" },
                { id: 7, nom: "RATODISOA", prenom: "Jeremi Richan Tossy", groupe: "GROUPE N° 1" },
                { id: 8, nom: "RANDRIAMANANTSOA", prenom: "Jean Nicolas", groupe: "GROUPE N° 1" },
                { id: 9, nom: "RABEARIVONY", prenom: "Ny Antso Lalaina", groupe: "GROUPE N° 1" },
                { id: 10, nom: "ANDRIAMAHEFA", prenom: "Vatosoa Firavaka", groupe: "GROUPE N° 1" },
                { id: 11, nom: "JOHARINANTENAINA", prenom: "Sitraky Ny Avo", groupe: "GROUPE N° 2" },
                { id: 12, nom: "RANDRIAMAHEFA", prenom: "Tanjona", groupe: "GROUPE N° 2" },
                { id: 13, nom: "RANDRIANIRINA", prenom: "Nomena Tiavina", groupe: "GROUPE N° 2" },
                { id: 14, nom: "ANDRIANANTENAINA", prenom: "Fabien Toky Fandresena", groupe: "GROUPE N° 2" },
                { id: 15, nom: "RAZAFINDRAINIBE", prenom: "Iandrisoa Brady", groupe: "GROUPE N° 2" },
                { id: 16, nom: "RAKOTONDRASOA", prenom: "Joharimisa", groupe: "GROUPE N° 2" },
                { id: 17, nom: "RANDRIANIRINA", prenom: "Fifaliana Natacha", groupe: "GROUPE N° 2" },
                { id: 18, nom: "RAKOTOVAO", prenom: "Andrianina Ny Aina", groupe: "GROUPE N° 2" },
                { id: 19, nom: "JAOJOMA", prenom: "Anjaraniaina Sedric", groupe: "GROUPE N° 2" },
                { id: 20, nom: "RAZAFINDRAINIBE", prenom: "elisa ivohasina", groupe: "GROUPE N° 3" },
                { id: 21, nom: "RAZAFIMAMONJY", prenom: "Tchelmino Windrick", groupe: "GROUPE N° 3" },
                { id: 22, nom: "ANDRIANIRINA", prenom: "Nantenaina Romi", groupe: "GROUPE N° 3" },
                { id: 23, nom: "ANDRIANARIMANANA", prenom: "Tojoheriniaina Fanomezana", groupe: "GROUPE N° 3" },
                { id: 24, nom: "RAZAFINDRAINIBE", prenom: "Miravo Ny Avo Joda Maminiaina", groupe: "GROUPE N° 3" },
                { id: 25, nom: "RAMAMONJINIAINA", prenom: "Zo Mercia", groupe: "GROUPE N° 3" },
                { id: 26, nom: "RAKOTONDRATREMA", prenom: "Sarobidinirina Fanantenana", groupe: "GROUPE N° 3" },
                { id: 27, nom: "ANDRIAMIANDRISOA", prenom: "Tolotra Maminiaina Roderic", groupe: "GROUPE N° 3" },
                { id: 28, nom: "RAKOTONIRINA", prenom: "Fifaliana Anthony", groupe: "GROUPE N° 3" },
                { id: 29, nom: "MAMINIAINA", prenom: "Vonjinirina Fanomezana Sarobidy", groupe: "GROUPE N° 3" },
                { id: 30, nom: "RAKOTOARIZAH", prenom: "Mihary Fitia", groupe: "GROUPE N° 3" },
                { id: 31, nom: "RAMAHALIARIVO", prenom: "Fiaro Iarilanja", groupe: "GROUPE N° 5" },
                { id: 32, nom: "ANDRIANANTENAINA", prenom: "Iavotra Laurencia", groupe: "GROUPE N° 5" },
                { id: 33, nom: "HARIMANANTSOA", prenom: "Nomenjanahary Lafatriniaina", groupe: "GROUPE N° 5" },
                { id: 34, nom: "RAKOTONIRINA", prenom: "Tolojanahary Niaina", groupe: "GROUPE N° 5" },
                { id: 35, nom: "RAMIANDRISOA", prenom: "Sitraka Nathan", groupe: "GROUPE N° 5" },
                { id: 36, nom: "ANDRIATAHIANA", prenom: "Tsiky Nambinina Ny Avo", groupe: "GROUPE N° 5" },
                { id: 37, nom: "RAJAOBELINA", prenom: "Nomenjanahary Joëlla", groupe: "GROUPE N° 5" },
                { id: 38, nom: "RAKOTOARIMANANA", prenom: "Jean Fabrice", groupe: "GROUPE N° 5" },
                { id: 39, nom: "RAVELOARISON", prenom: "Ambinintsoa Stella", groupe: "GROUPE N° 5" },
                { id: 40, nom: "RAMANANTSOA", prenom: "Heriniaina", groupe: "GROUPE N° 5" },
                { id: 41, nom: "RANDRIANARISOA", prenom: "Avosoa Juless", groupe: "GROUPE N° 6" },
                { id: 42, nom: "NAMBININTSOA", prenom: "Ezekia", groupe: "GROUPE N° 6" },
                { id: 43, nom: "CHYWWAH", prenom: "Honorée", groupe: "GROUPE N° 6" },
                { id: 44, nom: "ANDRIAMAHEFA", prenom: "Hanitriniala Miandrisoa Fanantenana", groupe: "GROUPE N° 6" },
                { id: 45, nom: "DIMBIN'NY AINA", prenom: "Nomenjanahary Andrianina Geoffroy", groupe: "GROUPE N° 6" },
                { id: 46, nom: "RAKOTOARIVONY", prenom: "Zo Mamitiana Olivier", groupe: "GROUPE N° 6" },
                { id: 47, nom: "Raveloarijaona", prenom: "Marc Ny Aina Nathanael", groupe: "GROUPE N° 6" },
                { id: 48, nom: "Rakotomalala", prenom: "Andrianina Fabrizio", groupe: "GROUPE N° 6" },
                { id: 49, nom: "ANDRIAMASIHARIMANANIAINA", prenom: "Fitiavana Krystelle", groupe: "GROUPE N° 6" },
                { id: 50, nom: "MAMIHARILAHATRA", prenom: "Laha Jaspy Solotiana", groupe: "GROUPE N° 6" },
                { id: 51, nom: "RAMPARANATENAINA", prenom: "Mandresy", groupe: "GROUPE N° 7" },
                { id: 52, nom: "RAKOTONDRAMANGA", prenom: "Aina Fenohery", groupe: "GROUPE N° 7" },
                { id: 53, nom: "RAKOTONDRAINIBE", prenom: "Rohiniaina Maria Grazia", groupe: "GROUPE N° 7" },
                { id: 54, nom: "RAZANAMPARANY", prenom: "Niaro Fandresena", groupe: "GROUPE N° 7" },
                { id: 55, nom: "RASOLOMANANARA", prenom: "gghgg", groupe: "GROUPE N° 7" },
                { id: 56, nom: "ANDRIAMIHARY", prenom: "Valisoa", groupe: "GROUPE N° 7" },
                { id: 57, nom: "RAFELANTSOA", prenom: "Ny Onitiana Carine", groupe: "GROUPE N° 7" },
                { id: 58, nom: "ROBSON", prenom: "Minosoa Ambinina", groupe: "GROUPE N° 7" },
                { id: 59, nom: "RANDRIAMANILONY", prenom: "Princills", groupe: "GROUPE N° 7" },
                { id: 60, nom: "RAMPARISON", prenom: "Andry Nandrandraina", groupe: "GROUPE N° 7" },
                { id: 61, nom: "RAFANOMEZANTSOA", prenom: "Tolojanahary Jean Michel", groupe: "GROUPE N° 7" }
            ];
            await fs.writeFile(STUDENTS_FILE, JSON.stringify(initialStudents, null, 2));
        }
        
        // Initialiser le fichier de présence s'il n'existe pas
        try {
            await fs.access(ATTENDANCE_FILE);
        } catch {
            await fs.writeFile(ATTENDANCE_FILE, JSON.stringify({}, null, 2));
        }
    } catch (error) {
        console.error('Erreur lors de la création du dossier ', error);
    }
}

// Routes API

// GET /api/students - Récupérer tous les étudiants
app.get('/api/students', async (req, res) => {
    try {
        const studentsData = await fs.readFile(STUDENTS_FILE, 'utf8');
        const students = JSON.parse(studentsData);
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des étudiants' });
    }
});

// GET /api/attendance - Récupérer les présences
app.get('/api/attendance', async (req, res) => {
    try {
        const attendanceData = await fs.readFile(ATTENDANCE_FILE, 'utf8');
        const attendance = JSON.parse(attendanceData);
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des présences' });
    }
});

// POST /api/attendance - Mettre à jour la présence d'un étudiant
app.post('/api/attendance', async (req, res) => {
    try {
        const { date, studentId, isPresent } = req.body;
        
        if (!date || studentId === undefined || isPresent === undefined) {
            return res.status(400).json({ error: 'Données manquantes' });
        }
        
        const attendanceData = await fs.readFile(ATTENDANCE_FILE, 'utf8');
        let attendance = JSON.parse(attendanceData);
        
        if (!attendance[date]) {
            attendance[date] = {};
        }
        
        attendance[date][studentId] = isPresent;
        
        await fs.writeFile(ATTENDANCE_FILE, JSON.stringify(attendance, null, 2));
        res.json({ success: true, message: 'Présence mise à jour avec succès' });
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la mise à jour de la présence' });
    }
});

// GET /api/attendance/date/:date - Récupérer les présences pour une date spécifique
app.get('/api/attendance/date/:date', async (req, res) => {
    try {
        const { date } = req.params;
        const attendanceData = await fs.readFile(ATTENDANCE_FILE, 'utf8');
        const attendance = JSON.parse(attendanceData);
        
        res.json(attendance[date] || {});
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des présences' });
    }
});

// GET /api/attendance/present/:date - Récupérer les étudiants présents pour une date
app.get('/api/attendance/present/:date', async (req, res) => {
    try {
        const { date } = req.params;
        const attendanceData = await fs.readFile(ATTENDANCE_FILE, 'utf8');
        const attendance = JSON.parse(attendanceData);
        
        const studentsData = await fs.readFile(STUDENTS_FILE, 'utf8');
        const students = JSON.parse(studentsData);
        
        const presentStudents = students.filter(student => 
            attendance[date] && attendance[date][student.id]
        );
        
        res.json(presentStudents);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des présents' });
    }
});

// GET /api/groups - Récupérer tous les groupes
app.get('/api/groups', async (req, res) => {
    try {
        const studentsData = await fs.readFile(STUDENTS_FILE, 'utf8');
        const students = JSON.parse(studentsData);
        
        const groups = [...new Set(students.map(s => s.groupe))];
        res.json(['all', ...groups]);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des groupes' });
    }
});

// GET /api/pdf/present/:date - Générer un PDF des présents
app.get('/api/pdf/present/:date', async (req, res) => {
    try {
        const { date } = req.params;
        
        const attendanceData = await fs.readFile(ATTENDANCE_FILE, 'utf8');
        const attendance = JSON.parse(attendanceData);
        
        const studentsData = await fs.readFile(STUDENTS_FILE, 'utf8');
        const students = JSON.parse(studentsData);
        
        const presentStudents = students.filter(student => 
            attendance[date] && attendance[date][student.id]
        );
        
        // Créer un nouveau document PDF
        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage([600, 800]);
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
        
        // Ajouter le titre
        page.drawText('Liste des Étudiants Présents', {
            x: 50,
            y: 750,
            size: 20,
            font: boldFont,
            color: rgb(0, 0, 0),
        });
        
        // Ajouter la date
        const formattedDate = new Date(date).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        page.drawText(`Date: ${formattedDate}`, {
            x: 50,
            y: 720,
            size: 12,
            font: font,
            color: rgb(0, 0, 0),
        });
        
        // Ajouter le nombre total
        page.drawText(`Total présents: ${presentStudents.length}`, {
            x: 50,
            y: 700,
            size: 12,
            font: font,
            color: rgb(0, 0, 0),
        });
        
        // Ajouter les en-têtes du tableau
        page.drawText('N°', { x: 50, y: 670, size: 12, font: boldFont, color: rgb(0, 0, 0) });
        page.drawText('Nom', { x: 100, y: 670, size: 12, font: boldFont, color: rgb(0, 0, 0) });
        page.drawText('Prénom', { x: 250, y: 670, size: 12, font: boldFont, color: rgb(0, 0, 0) });
        page.drawText('Groupe', { x: 400, y: 670, size: 12, font: boldFont, color: rgb(0, 0, 0) });
        
        // Ajouter une ligne de séparation
        page.drawLine({
            start: { x: 50, y: 660 },
            end: { x: 550, y: 660 },
            thickness: 1,
            color: rgb(0, 0, 0),
        });
        
        // Ajouter les données des étudiants
        let y = 640;
        presentStudents.forEach((student, index) => {
            if (y < 100) {
                // Ajouter une nouvelle page si nécessaire
                page = pdfDoc.addPage([600, 800]);
                y = 750;
            }
            
            page.drawText(`${index + 1}`, { x: 50, y: y, size: 10, font: font, color: rgb(0, 0, 0) });
            page.drawText(student.nom, { x: 100, y: y, size: 10, font: font, color: rgb(0, 0, 0) });
            page.drawText(student.prenom, { x: 250, y: y, size: 10, font: font, color: rgb(0, 0, 0) });
            page.drawText(student.groupe, { x: 400, y: y, size: 10, font: font, color: rgb(0, 0, 0) });
            
            y -= 20;
        });
        
        // Générer le PDF
        const pdfBytes = await pdfDoc.save();
        
        // Envoyer le PDF en réponse
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=presences_L1_MIT_${date.replace(/-/g, '_')}.pdf`);
        res.send(Buffer.from(pdfBytes));
    } catch (error) {
        console.error('Erreur PDF:', error);
        res.status(500).json({ error: 'Erreur lors de la génération du PDF' });
    }
});

// Route pour servir l'application frontend
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Démarrer le serveur
async function startServer() {
    await ensureDataDirectory();
    
    app.listen(PORT, () => {
        console.log(`Serveur démarré sur le port ${PORT}`);
        console.log(`Accédez à l'application à l'adresse: http://localhost:${PORT}`);
    });
}

startServer();