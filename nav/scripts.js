// Let's define a command.
annyang.setLanguage('en-US')

const commands = {
    'Hello': () => {
        alert('Hello world!'); 
    },

    'Change the color to *color': (color) => {
        const target = color.trim().toLowerCase();
        console.log(`Change the color to ${target}`); 
        document.body.style.backgroundColor = target
    },

    'Navigate to *page': (page) => {
        const target = page.trim().toLowerCase();
        console.log(`Navigate to ${target}`); 
        window.location = `${target}.html`;
    },

    'Lookup *stock': (stock) => {
        const target = stock.trim().toUpperCase();
        console.log(`Lookup the stock: ${target}`); 
        drawGraph(30);
    },

    'Load Dog Breed *name': (name) => {
        const target = name.trim().toLowerCase();
        console.log(`Looking breed: ${target}`); 
        showDogInfo(getIdByName(name));
    }
};

// Add our commands to annyang
annyang.addCommands(commands);

// Start listening.
annyang.start();
