/**
 * Composant de carte de prix réutilisable
 * 
 * @example
 * const card = createPricingCard({
 *   title: "Basic Plan",
 *   price: "$9.99 /month",
 *   features: ["1 GB Storage", "Basic Support"],
 *   buttonText: "Start Trial",
 *   onButtonClick: () => console.log("Clicked!")
 * });
 * document.body.appendChild(card);
 */

class PricingCard {
    constructor(config = {}) {
        this.config = {
            title: config.title || "Basic Plan",
            price: config.price || "$9.99 /month",
            features: config.features || [],
            buttonText: config.buttonText || "Start Trial",
            onButtonClick: config.onButtonClick || null,
            cardClass: config.cardClass || "pricing-card"
        };
    }

    /**
     * Crée et retourne l'élément HTML de la carte
     * @returns {HTMLElement}
     */
    render() {
        const card = document.createElement('div');
        card.className = this.config.cardClass;

        // Titre
        const title = document.createElement('h2');
        title.className = 'title';
        title.textContent = this.config.title;

        // Prix
        const price = document.createElement('p');
        price.className = 'price';
        price.textContent = this.config.price;

        // Liste des fonctionnalités
        const featuresList = document.createElement('ul');
        featuresList.className = 'features';
        
        this.config.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });

        // Bouton
        const button = document.createElement('button');
        button.className = 'btn';
        button.textContent = this.config.buttonText;
        
        if (this.config.onButtonClick && typeof this.config.onButtonClick === 'function') {
            button.addEventListener('click', this.config.onButtonClick);
        } else {
            button.addEventListener('click', () => {
                console.log(`Plan sélectionné: ${this.config.title}`);
            });
        }

        // Assemblage
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(featuresList);
        card.appendChild(button);

        return card;
    }
}

/**
 * Fonction utilitaire pour créer rapidement une carte
 * @param {Object} config - Configuration de la carte
 * @returns {HTMLElement}
 */
function createPricingCard(config) {
    const card = new PricingCard(config);
    return card.render();
}

// Export pour utilisation dans les modules ES6
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PricingCard, createPricingCard };
}


