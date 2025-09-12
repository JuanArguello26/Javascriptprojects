// --- Data for the Website ---
// This is where we store all the information for our components.
// It's an array of objects, which makes it easy to manage and update.

const hardwareData = {
    cpus: [
        {
            name: "Intel Core i9 Series",
            description: "Intel's flagship CPUs, designed for high-end gaming, content creation, and intensive multitasking. They offer top-tier performance with high clock speeds and core counts.",
            imageUrl: "https://placehold.co/600x400/3B82F6/FFFFFF?text=Intel+CPU",
            manufacturerUrl: "https://www.intel.com/content/www/us/en/products/processors/core/i9.html"
        },
        {
            name: "AMD Ryzen 9 Series",
            description: "AMD's top-of-the-line processors, known for their exceptional multi-core performance, making them ideal for professional workloads like video editing and 3D rendering.",
            imageUrl: "https://placehold.co/600x400/EF4444/FFFFFF?text=AMD+CPU",
            manufacturerUrl: "https://www.amd.com/en/processors/ryzen-9"
        },
        {
            name: "Apple M-Series",
            description: "Apple's custom ARM-based chips, offering a powerful combination of performance and power efficiency, integrated into Mac computers.",
            imageUrl: "https://placehold.co/600x400/A0A0A0/FFFFFF?text=Apple+Chip",
            manufacturerUrl: "https://www.apple.com/mac/"
        }
    ],
    gpus: [
        {
            name: "NVIDIA GeForce RTX Series",
            description: "Leading GPUs for gaming, featuring real-time ray tracing and AI-enhanced graphics (DLSS). They deliver cutting-edge performance for gamers and creators.",
            imageUrl: "https://placehold.co/600x400/76B900/FFFFFF?text=NVIDIA+GPU",
            manufacturerUrl: "https://www.nvidia.com/en-us/geforce/graphics-cards/"
        },
        {
            name: "AMD Radeon RX Series",
            description: "Competitive graphics cards offering excellent performance, often at a great value. Known for their high-speed GDDR6 memory and RDNA architecture.",
            imageUrl: "https://placehold.co/600x400/ED1C24/FFFFFF?text=AMD+GPU",
            manufacturerUrl: "https://www.amd.com/en/graphics/radeon-rx-graphics"
        }
    ],
    motherboards: [
        {
            name: "ASUS ROG Series",
            description: "Republic of Gamers (ROG) motherboards are designed for enthusiasts, offering premium features, robust power delivery, and extensive customization options for high-performance builds.",
            imageUrl: "https://placehold.co/600x400/D80000/FFFFFF?text=ASUS+ROG",
            manufacturerUrl: "https://rog.asus.com/"
        },
        {
            name: "MSI MPG Series",
            description: "MSI Performance Gaming (MPG) motherboards provide a solid balance of features, performance, and style, catering to gamers who want a powerful and reliable system.",
            imageUrl: "https://placehold.co/600x400/1A1A1A/FFFFFF?text=MSI+MPG",
            manufacturerUrl: "https://www.msi.com/Motherboards"
        },
        {
            name: "Gigabyte AORUS Series",
            description: "AORUS is Gigabyte's premium gaming brand. These motherboards are known for their advanced thermal designs, durability, and high-quality components for stable performance.",
            imageUrl: "https://placehold.co/600x400/FF6600/FFFFFF?text=Gigabyte+Aorus",
            manufacturerUrl: "https://www.aorus.com/motherboards"
        }
    ]
};

const softwareData = {
    os: [
        {
            name: "Microsoft Windows",
            description: "The most widely used desktop operating system, known for its vast hardware and software compatibility, making it a standard for gaming and productivity.",
            imageUrl: "https://placehold.co/600x400/0078D4/FFFFFF?text=Windows",
            manufacturerUrl: "https://www.microsoft.com/en-us/windows"
        },
        {
            name: "Apple macOS",
            description: "The operating system for Apple's Mac computers, praised for its user-friendly interface, strong security, and seamless integration with the Apple ecosystem.",
            imageUrl: "https://placehold.co/600x400/1C1C1E/FFFFFF?text=macOS",
            manufacturerUrl: "https://www.apple.com/macos/"
        },
        {
            name: "Linux (Various Distros)",
            description: "An open-source operating system known for its stability, security, and flexibility. Popular among developers and for server environments. (e.g., Ubuntu, Fedora).",
            imageUrl: "https://placehold.co/600x400/DD4814/FFFFFF?text=Linux",
            manufacturerUrl: "https://ubuntu.com/"
        }
    ]
};


// --- Functions to Render Content ---

/**
 * A generic function to create an HTML card for a component.
 * @param {object} item - The object containing data (name, description, etc.).
 * @returns {string} - The HTML string for the component card.
 */
function createComponentCard(item) {
    return `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
            <img src="${item.imageUrl}" alt="${item.name}" class="w-full h-48 object-cover">
            <div class="p-6 flex flex-col flex-grow">
                <h3 class="text-xl font-bold mb-2">${item.name}</h3>
                <p class="text-gray-600 text-sm flex-grow">${item.description}</p>
                <a href="${item.manufacturerUrl}" target="_blank" rel="noopener noreferrer" class="mt-4 inline-block bg-indigo-600 text-white text-center font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors duration-200">
                    Visit Manufacturer
                </a>
            </div>
        </div>
    `;
}

/**
 * A function to populate a section of the website with cards.
 * @param {string} elementId - The ID of the HTML element to populate.
 * @param {Array<object>} dataArray - The array of data to render.
 */
function populateSection(elementId, dataArray) {
    const sectionElement = document.getElementById(elementId);
    if (sectionElement) {
        // Map over the data array to create an HTML string for each card,
        // then join them all together.
        sectionElement.innerHTML = dataArray.map(createComponentCard).join('');
    }
}


// --- Event Listener to Load Content ---

// This event fires when the basic HTML of the page has been loaded.
document.addEventListener('DOMContentLoaded', () => {
    // Populate each section with its corresponding data.
    populateSection('cpu-list', hardwareData.cpus);
    populateSection('gpu-list', hardwareData.gpus);
    populateSection('motherboard-list', hardwareData.motherboards);
    populateSection('software-list', softwareData.os);
});
