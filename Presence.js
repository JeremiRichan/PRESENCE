// Données des étudiants
const students = [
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
    { id: 62, nom: "RAMORAVELONA", prenom: "Jean Dominique", groupe: "GROUPE N° 3" },
    { id: 31, nom: "RAMAHALIARIVO", prenom: "Fiaro Iarilanja", groupe: "GROUPE N° 4" },
    { id: 32, nom: "ANDRIANANTENAINA", prenom: "Iavotra Laurencia", groupe: "GROUPE N° 4" },
    { id: 33, nom: "HARIMANANTSOA", prenom: "Nomenjanahary Lafatriniaina", groupe: "GROUPE N° 4" },
    { id: 34, nom: "RAKOTONIRINA", prenom: "Tolojanahary Niaina", groupe: "GROUPE N° 4" },
    { id: 35, nom: "RAMIANDRISOA", prenom: "Sitraka Nathan", groupe: "GROUPE N° 4" },
    { id: 36, nom: "ANDRIATAHIANA", prenom: "Tsiky Nambinina Ny Avo", groupe: "GROUPE N° 4" },
    { id: 37, nom: "RAJAOBELINA", prenom: "Nomenjanahary Joëlla", groupe: "GROUPE N° 4" },
    { id: 38, nom: "RAKOTOARIMANANA", prenom: "Jean Fabrice", groupe: "GROUPE N° 4" },
    { id: 39, nom: "RAVELOARISON", prenom: "Ambinintsoa Stella", groupe: "GROUPE N° 4" },
    { id: 40, nom: "RAMANANTSOA", prenom: "Heriniaina", groupe: "GROUPE N° 4" },
    { id: 41, nom: "RANDRIANARISOA", prenom: "Avosoa Juless", groupe: "GROUPE N° 5" },
    { id: 42, nom: "NAMBININTSOA", prenom: "Ezekia", groupe: "GROUPE N° 5" },
    { id: 43, nom: "CHYWWAH", prenom: "Honorée", groupe: "GROUPE N° 5" },
    { id: 63, nom: "NAMBININJANAHARY", prenom: "Josia", groupe: "GROUPE N° 5" },
    { id: 44, nom: "ANDRIAMAHEFA", prenom: "Hanitriniala Miandrisoa Fanantenana", groupe: "GROUPE N° 5" },
    { id: 45, nom: "DIMBIN'NY AINA", prenom: "Nomenjanahary Andrianina Geoffroy", groupe: "GROUPE N° 5" },
    { id: 46, nom: "RAKOTOARIVONY", prenom: "Zo Mamitiana Olivier", groupe: "GROUPE N° 5" },
    { id: 47, nom: "Raveloarijaona", prenom: "Marc Ny Aina Nathanael", groupe: "GROUPE N° 5" },
    { id: 48, nom: "Rakotomalala", prenom: "Andrianina Fabrizio", groupe: "GROUPE N° 5" },
    { id: 49, nom: "ANDRIAMASIHARIMANANIAINA", prenom: "Fitiavana Krystelle", groupe: "GROUPE N° 5" },
    { id: 50, nom: "MAMIHARILAHATRA", prenom: "Laha Jaspy Solotiana", groupe: "GROUPE N° 5" },
    { id: 51, nom: "RAMPARANATENAINA", prenom: "Mandresy", groupe: "GROUPE N° 6" },
    { id: 52, nom: "RAKOTONDRAMANGA", prenom: "Aina Fenohery", groupe: "GROUPE N° 6" },
    { id: 53, nom: "RAKOTONDRAINIBE", prenom: "Rohiniaina Maria Grazia", groupe: "GROUPE N° 6" },
    { id: 54, nom: "RAZANAMPARANY", prenom: "Niaro Fandresena", groupe: "GROUPE N° 6" },
    { id: 55, nom: "RASOLOMANANARA", prenom: "gghgg", groupe: "GROUPE N° 6" },
    { id: 56, nom: "ANDRIAMIHARY", prenom: "Valisoa", groupe: "GROUPE N° 6" },
    { id: 57, nom: "RAFELANTSOA", prenom: "Ny Onitiana Carine", groupe: "GROUPE N° 6" },
    { id: 58, nom: "ROBSON", prenom: "Minosoa Ambinina", groupe: "GROUPE N° 6" },
    { id: 59, nom: "RANDRIAMANILONY", prenom: "Princills", groupe: "GROUPE N° 6" },
    { id: 60, nom: "RAMPARISON", prenom: "Andry Nandrandraina", groupe: "GROUPE N° 6" },
    { id: 61, nom: "RAFANOMEZANTSOA", prenom: "Tolojanahary Jean Michel", groupe: "GROUPE N° 6" }
];

// État de la présence
let attendanceRecords = {};
let selectedGroup = 'all';
let searchTerm = '';
let attendanceDate = '';
let isSyncing = false;
let syncTimeout = null;

// Éléments DOM
let attendanceDateInput, groupFilterSelect, searchInput, downloadPdfBtn, 
    studentsContainer, noResultsDiv, successMessage, errorMessage, 
    errorTextSpan, totalStudentsSpan, presentCountSpan, absentCountSpan, 
    presenceRateSpan, searchInstructionDiv, syncStatus, syncMessage, syncDot;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Récupérer les éléments DOM
    attendanceDateInput = document.getElementById('attendance-date');
    groupFilterSelect = document.getElementById('group-filter');
    searchInput = document.getElementById('search-input');
    downloadPdfBtn = document.getElementById('download-pdf');
    studentsContainer = document.getElementById('students-container');
    noResultsDiv = document.getElementById('no-results');
    successMessage = document.getElementById('success-message');
    errorMessage = document.getElementById('error-message');
    errorTextSpan = document.getElementById('error-text');
    totalStudentsSpan = document.getElementById('total-students');
    presentCountSpan = document.getElementById('present-count');
    absentCountSpan = document.getElementById('absent-count');
    presenceRateSpan = document.getElementById('presence-rate');
    searchInstructionDiv = document.getElementById('search-instruction');
    syncStatus = document.getElementById('sync-status');
    syncMessage = document.getElementById('sync-message');
    syncDot = document.querySelector('.sync-dot');

    // Définir la date d'aujourd'hui
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    attendanceDate = `${year}-${month}-${day}`;
    attendanceDateInput.value = attendanceDate;
    
    // Charger les données depuis le stockage local
    loadFromLocal();
    
    // Remplir la liste des groupes
    populateGroups();
    
    // Initialiser les enregistrements de présence
    initializeAttendanceRecords();
    
    // Afficher l'instruction de recherche par défaut
    showSearchInstruction();
    
    // Mettre à jour les statistiques
    updateStats();
    
    // Ajouter les écouteurs d'événements
    addEventListeners();
    
    // Sauvegarder périodiquement
    setInterval(saveToLocal, 30000); // Sauvegarde toutes les 30 secondes
});

// Remplir la liste des groupes
function populateGroups() {
    try {
        const groups = ['all', ...new Set(students.map(s => s.groupe))];
        groupFilterSelect.innerHTML = '';
        
        groups.forEach(group => {
            const option = document.createElement('option');
            option.value = group;
            option.textContent = group === 'all' ? 'Tous les groupes' : group;
            groupFilterSelect.appendChild(option);
        });
    } catch (error) {
        showError('Erreur lors du chargement des groupes: ' + error.message);
        updateSyncStatus('error', 'Erreur de synchronisation');
    }
}

// Initialiser les enregistrements de présence
function initializeAttendanceRecords() {
    try {
        if (!attendanceRecords[attendanceDate]) {
            attendanceRecords[attendanceDate] = {};
            students.forEach(student => {
                if (attendanceRecords[attendanceDate][student.id] === undefined) {
                    attendanceRecords[attendanceDate][student.id] = false;
                }
            });
            saveToLocal(); // Sauvegarder après initialisation
        }
    } catch (error) {
        showError('Erreur lors de l\'initialisation des présences: ' + error.message);
        updateSyncStatus('error', 'Erreur d\'initialisation');
    }
}

// Ajouter les écouteurs d'événements
function addEventListeners() {
    try {
        attendanceDateInput.addEventListener('change', function() {
            attendanceDate = this.value;
            initializeAttendanceRecords();
            if (searchTerm.trim() !== '') {
                renderStudents();
                updateStats();
            }
            saveToLocal(); // Sauvegarder après changement de date
        });
        
        groupFilterSelect.addEventListener('change', function() {
            selectedGroup = this.value;
            if (searchTerm.trim() !== '') {
                renderStudents();
                updateStats();
            }
        });
        
        searchInput.addEventListener('input', function() {
            searchTerm = this.value;
            if (searchTerm.trim() === '') {
                showSearchInstruction();
                updateStats();
            } else {
                renderStudents();
                updateStats();
            }
        });
        
        downloadPdfBtn.addEventListener('click', downloadPresentStudentsPDF);
    } catch (error) {
        showError('Erreur lors de l\'ajout des écouteurs d\'événements: ' + error.message);
        updateSyncStatus('error', 'Erreur d\'événements');
    }
}

// Filtrer les étudiants
function getFilteredStudents() {
    try {
        return students.filter(student => {
            const matchesGroup = selectedGroup === 'all' || student.groupe === selectedGroup;
            const matchesSearch = student.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                 student.prenom.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesGroup && matchesSearch;
        });
    } catch (error) {
        showError('Erreur lors du filtrage des étudiants: ' + error.message);
        return [];
    }
}

// Rendre la liste des étudiants
function renderStudents() {
    try {
        const filteredStudents = getFilteredStudents();
        studentsContainer.innerHTML = '';
        
        // Cacher l'instruction de recherche
        searchInstructionDiv.style.display = 'none';
        
        if (filteredStudents.length === 0) {
            noResultsDiv.style.display = 'block';
            updateStats();
            return;
        }
        
        noResultsDiv.style.display = 'none';
        
        filteredStudents.forEach(student => {
            const isPresent = attendanceRecords[attendanceDate] && attendanceRecords[attendanceDate][student.id];
            const studentCard = createStudentCard(student, isPresent);
            studentsContainer.appendChild(studentCard);
        });
        
        updateStats();
    } catch (error) {
        showError('Erreur lors de l\'affichage des étudiants: ' + error.message);
        updateSyncStatus('error', 'Erreur d\'affichage');
    }
}

// Créer une carte d'étudiant
function createStudentCard(student, isPresent) {
    try {
        const card = document.createElement('div');
        card.className = `student-card ${isPresent ? 'present' : 'absent'}`;
        card.dataset.id = student.id;
        
        const studentInfo = document.createElement('div');
        studentInfo.className = 'student-info';
        
        const avatar = document.createElement('div');
        avatar.className = `avatar ${isPresent ? 'present' : 'absent'}`;
        avatar.textContent = student.prenom.charAt(0).toUpperCase();
        
        const studentDetails = document.createElement('div');
        studentDetails.className = 'student-details';
        
        const studentName = document.createElement('h3');
        studentName.className = 'student-name';
        studentName.textContent = `${student.prenom} ${student.nom}`;
        
        const studentGroup = document.createElement('p');
        studentGroup.className = 'student-group';
        studentGroup.textContent = student.groupe;
        
        studentDetails.appendChild(studentName);
        studentDetails.appendChild(studentGroup);
        
        studentInfo.appendChild(avatar);
        studentInfo.appendChild(studentDetails);
        
        const attendanceBtn = document.createElement('button');
        attendanceBtn.className = `attendance-btn ${isPresent ? 'present' : 'absent'}`;
        attendanceBtn.textContent = isPresent ? 'Présent' : 'Absent';
        attendanceBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleAttendance(student.id);
        });
        
        card.appendChild(studentInfo);
        card.appendChild(attendanceBtn);
        
        card.addEventListener('click', function() {
            toggleAttendance(student.id);
        });
        
        return card;
    } catch (error) {
        showError('Erreur lors de la création de la carte étudiant: ' + error.message);
        return document.createElement('div');
    }
}

// Basculer la présence d'un étudiant (version sécurisée)
function toggleAttendance(studentId) {
    try {
        updateSyncStatus('syncing', 'Synchronisation en cours...');
        
        // S'assurer que l'objet existe
        if (!attendanceRecords[attendanceDate]) {
            attendanceRecords[attendanceDate] = {};
        }
        
        // Vérification de sécurité supplémentaire
        const student = students.find(s => s.id === studentId);
        if (!student) {
            throw new Error('Étudiant non trouvé');
        }
        
        // Basculer la présence
        attendanceRecords[attendanceDate][studentId] = !attendanceRecords[attendanceDate][studentId];
        
        // Sauvegarder immédiatement
        saveToLocal();
        
        renderStudents();
        updateStats();
        
        // Afficher un message de succès
        showSuccessMessage();
        
        // Mettre à jour le statut de synchronisation
        setTimeout(() => {
            updateSyncStatus('synced', 'Synchronisé');
        }, 500);
    } catch (error) {
        showError('Erreur lors du changement de présence: ' + error.message);
        updateSyncStatus('error', 'Erreur de synchronisation');
    }
}

// Mettre à jour les statistiques
function updateStats() {
    try {
        const filteredStudents = getFilteredStudents();
        let presentCount = 0;
        let totalStudents = filteredStudents.length;
        
        // Calculer le nombre de présents
        filteredStudents.forEach(student => {
            if (attendanceRecords[attendanceDate] && attendanceRecords[attendanceDate][student.id]) {
                presentCount++;
            }
        });
        
        const absentCount = totalStudents - presentCount;
        const presenceRate = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 0;
        
        // Mettre à jour l'interface
        totalStudentsSpan.textContent = totalStudents;
        presentCountSpan.textContent = presentCount;
        absentCountSpan.textContent = absentCount;
        presenceRateSpan.textContent = `${presenceRate}%`;
    } catch (error) {
        showError('Erreur lors de la mise à jour des statistiques: ' + error.message);
        updateSyncStatus('error', 'Erreur de statistiques');
    }
}

// Afficher le message de succès
function showSuccessMessage() {
    successMessage.classList.add('show');
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
}

// Afficher le message d'erreur
function showError(message) {
    errorTextSpan.textContent = message;
    errorMessage.classList.add('show');
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 5000);
}

// Afficher l'instruction de recherche
function showSearchInstruction() {
    studentsContainer.innerHTML = '';
    noResultsDiv.style.display = 'none';
    searchInstructionDiv.style.display = 'block';
    
    // Réinitialiser les stats quand on affiche l'instruction
    totalStudentsSpan.textContent = '0';
    presentCountSpan.textContent = '0';
    absentCountSpan.textContent = '0';
    presenceRateSpan.textContent = '0%';
}

// Télécharger la liste des présents en PDF
function downloadPresentStudentsPDF() {
    try {
        // Vérifier si jsPDF est disponible
        if (typeof window.jspdf === 'undefined') {
            showError('La bibliothèque jsPDF n\'est pas chargée correctement');
            return;
        }
        
        const { jsPDF } = window.jspdf;
        
        // Obtenir les étudiants présents
        const filteredStudents = getFilteredStudents();
        const presentStudents = filteredStudents.filter(student => 
            attendanceRecords[attendanceDate] && attendanceRecords[attendanceDate][student.id]
        );
        
        if (presentStudents.length === 0) {
            showError('Aucun étudiant présent à exporter');
            return;
        }
        
        // Créer un nouveau document PDF
        const doc = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });
        
        // Ajouter le titre
        doc.setFontSize(20);
        doc.setFont('helvetica', 'bold');
        doc.text('Liste des Étudiants Présents', 105, 20, { align: 'center' });
        
        // Ajouter la date
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text(`Date: ${formatDate(attendanceDate)}`, 105, 30, { align: 'center' });
        
        // Ajouter le nombre total
        doc.text(`Total présents: ${presentStudents.length}`, 105, 40, { align: 'center' });
        
        // Ajouter une ligne de séparation
        doc.setLineWidth(0.5);
        doc.line(20, 45, 190, 45);
        
        // Ajouter les en-têtes du tableau
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('N°', 20, 55);
        doc.text('Nom', 35, 55);
        doc.text('Prénom', 90, 55);
        doc.text('Groupe', 150, 55);
        
        // Ajouter une ligne sous les en-têtes
        doc.setLineWidth(0.2);
        doc.line(20, 57, 190, 57);
        
        // Ajouter les données des étudiants
        doc.setFont('helvetica', 'normal');
        let y = 65;
        
        presentStudents.forEach((student, index) => {
            // Vérifier si on doit ajouter une nouvelle page
            if (y > 280) {
                doc.addPage();
                y = 20;
                
                // Répéter les en-têtes sur la nouvelle page
                doc.setFont('helvetica', 'bold');
                doc.text('N°', 20, y);
                doc.text('Nom', 35, y);
                doc.text('Prénom', 90, y);
                doc.text('Groupe', 150, y);
                
                doc.setLineWidth(0.2);
                doc.line(20, y + 2, 190, y + 2);
                
                y += 10;
                doc.setFont('helvetica', 'normal');
            }
            
            // Ajouter les données de l'étudiant
            doc.text(`${index + 1}`, 20, y);
            doc.text(student.nom, 35, y);
            doc.text(student.prenom, 90, y);
            doc.text(student.groupe, 150, y);
            
            y += 10;
        });
        
        // Ajouter le pied de page
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(10);
            doc.setFont('helvetica', 'italic');
            doc.text(`Page ${i} sur ${pageCount}`, 105, 290, { align: 'center' });
            doc.text('Généré par Système de Présence - L1 MIT', 105, 295, { align: 'center' });
        }
        
        // Télécharger le PDF
        const fileName = `presences_L1_MIT_${attendanceDate.replace(/-/g, '_')}.pdf`;
        doc.save(fileName);
        
        showSuccessMessage();
    } catch (error) {
        showError('Erreur lors de la génération du PDF: ' + error.message);
        console.error('Erreur détaillée:', error);
        updateSyncStatus('error', 'Erreur PDF');
    }
}

// Formater la date pour l'affichage
function formatDate(dateString) {
    try {
        const date = new Date(dateString);
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('fr-FR', options);
    } catch (error) {
        return dateString;
    }
}

// Fonction de validation des données
function validateStudentData(student) {
    try {
        if (!student || typeof student !== 'object') {
            return false;
        }
        
        if (!student.id || typeof student.id !== 'number') {
            return false;
        }
        
        if (!student.nom || typeof student.nom !== 'string' || student.nom.trim() === '') {
            return false;
        }
        
        if (!student.prenom || typeof student.prenom !== 'string' || student.prenom.trim() === '') {
            return false;
        }
        
        if (!student.groupe || typeof student.groupe !== 'string' || student.groupe.trim() === '') {
            return false;
        }
        
        return true;
    } catch (error) {
        console.error('Erreur de validation:', error);
        return false;
    }
}

// Mettre à jour le statut de synchronisation
function updateSyncStatus(status, message) {
    if (syncStatus && syncMessage) {
        syncStatus.className = `sync-status ${status}`;
        syncMessage.textContent = message;
    }
}

// Fonction de sauvegarde locale améliorée
function saveToLocal() {
    try {
        if (isSyncing) return; // Éviter les sauvegardes concurrentes
        
        isSyncing = true;
        updateSyncStatus('syncing', 'Sauvegarde en cours...');
        
        const dataToSave = {
            attendanceRecords: attendanceRecords,
            lastUpdate: new Date().toISOString(),
            version: '1.0'
        };
        
        localStorage.setItem('attendance_app_data', JSON.stringify(dataToSave));
        
        isSyncing = false;
        updateSyncStatus('synced', 'Synchronisé');
        
        console.log('Données sauvegardées avec succès');
    } catch (error) {
        isSyncing = false;
        console.warn('Impossible de sauvegarder localement:', error.message);
        updateSyncStatus('error', 'Erreur de sauvegarde');
    }
}

// Fonction de chargement depuis le local améliorée
function loadFromLocal() {
    try {
        updateSyncStatus('syncing', 'Chargement des données...');
        
        const savedData = localStorage.getItem('attendance_app_data');
        
        if (savedData) {
            const parsedData = JSON.parse(savedData);
            attendanceRecords = parsedData.attendanceRecords || {};
            console.log('Données chargées depuis le stockage local (dernière mise à jour:', parsedData.lastUpdate, ')');
            updateSyncStatus('synced', 'Données chargées');
        } else {
            attendanceRecords = {};
            console.log('Aucune donnée précédente trouvée, initialisation...');
            updateSyncStatus('synced', 'Initialisation terminée');
        }
    } catch (error) {
        console.warn('Impossible de charger depuis le stockage local:', error.message);
        attendanceRecords = {};
        updateSyncStatus('error', 'Erreur de chargement');
    }
}

// Ajouter un gestionnaire d'erreurs global
window.addEventListener('error', function(e) {
    console.error('Erreur globale:', e.error);
    updateSyncStatus('error', 'Erreur système');
});

// Sauvegarder avant de quitter la page
window.addEventListener('beforeunload', function(e) {
    saveToLocal();
});