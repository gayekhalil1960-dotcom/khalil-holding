document.addEventListener('DOMContentLoaded', () => {
    
    // Sélection des boutons et des panneaux de contenu
    const buttons = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            
            // 1. Retirer la classe 'active' de tous les boutons
            buttons.forEach(btn => btn.classList.remove('active'));
            
            // 2. Retirer la classe 'active' de tous les panneaux
            panels.forEach(panel => panel.classList.remove('active'));

            // 3. Ajouter la classe 'active' au bouton cliqué
            button.classList.add('active');

            // 4. Récupérer l'identifiant de la section cible (ex: "voitures")
            const targetId = button.getAttribute('data-target');
            
            // 5. Activer le panneau correspondant
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

});