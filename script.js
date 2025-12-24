let filters = {
  
    brightness: { min: 0, max: 200, value: 100, unit: "%" }
  ,
  
    contrast: { min: 0, max: 200, value: 100, unit: "%" }
  ,
  
    saturation: { min: 0, max: 200, value: 100, unit: "%" }
  ,
  
    grayscale: { min: 0, max: 100, value: 0, unit: "%" }
  ,
  
    sepia: { min: 0, max: 100, value: 0, unit: "%" }
  ,
  
    blur: { min: 0, max: 20, value: 0, unit: "px" }
  ,
  
    "hue-rotate": { min: 0, max: 360, value: 0, unit: "deg" }
  ,
  
    invert: { min: 0, max: 100, value: 0, unit: "%" }
  ,
  
    opacity: { min: 0, max: 100, value: 100, unit: "%" }
  
};


const filterContainer = document.querySelector('.filters')
const imageCanvas = document.querySelector('#image-canvas')
const imgInput = document.querySelector('#input-image')
const canvasCtx = imageCanvas.getContext("2d");
const resetBtn = document.querySelector(".reset")
const downloadBtn = document.querySelector(".download");
const presetContainer = document.querySelector(".presets");

let file = null;
let image = null;

function createFilterElement(name,unit="%",value,min,max){

    const div = document.createElement("div");
    div.classList.add("filter");
    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    const p = document.createElement('p');
    p.innerText = name;

    input.addEventListener("input", e => {
        filters[name].value = input.value;
        // console.log(filters[name],filters[name].value);
        applyFilters()
        
    });

    div.appendChild(p);
    div.appendChild(input);
    return div;
}

function createFilters() {
    Object.keys(filters).forEach(key => {
        const filterElement = createFilterElement(key,filters[key].unit,filters[key].value,filters[key].min,filters[key].max)
        filterContainer.appendChild(filterElement)
    })
}
createFilters();


imgInput.addEventListener("change" , (e) => {
    file = e.target.files[0];
    const imgPlaceholder = document.querySelector(".img-placeholder");
    imgPlaceholder.style.display = 'none';

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img,0,0);

    }
})

function applyFilters(){
    canvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height);
    canvasCtx.filter = `
  brightness(${filters.brightness.value}${filters.brightness.unit})
  contrast(${filters.contrast.value}${filters.contrast.unit})
  saturate(${filters.saturation.value}${filters.saturation.unit})
  grayscale(${filters.grayscale.value}${filters.grayscale.unit})
  sepia(${filters.sepia.value}${filters.sepia.unit})
  blur(${filters.blur.value}${filters.blur.unit})
  hue-rotate(${filters["hue-rotate"].value}${filters["hue-rotate"].unit})
  invert(${filters.invert.value}${filters.invert.unit})
  opacity(${filters.opacity.value}${filters.opacity.unit})
`;
    canvasCtx.drawImage(image,0,0);
}

resetBtn.addEventListener("click",() => {
    filters = {
  
    brightness: { min: 0, max: 200, value: 100, unit: "%" }
  ,
  
    contrast: { min: 0, max: 200, value: 100, unit: "%" }
  ,
  
    saturation: { min: 0, max: 200, value: 100, unit: "%" }
  ,
  
    grayscale: { min: 0, max: 100, value: 0, unit: "%" }
  ,
  
    sepia: { min: 0, max: 100, value: 0, unit: "%" }
  ,
  
    blur: { min: 0, max: 20, value: 0, unit: "px" }
  ,
  
    "hue-rotate": { min: 0, max: 360, value: 0, unit: "deg" }
  ,
  
    invert: { min: 0, max: 100, value: 0, unit: "%" }
  ,
  
    opacity: { min: 0, max: 100, value: 100, unit: "%" }
  
};
applyFilters();
filterContainer.innerHTML = '';
createFilters();
})

downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "edited-image.png";  
  link.href = imageCanvas.toDataURL();
  link.click();
});

const presets = {
  normal: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    grayscale: 0,
    sepia: 0,
    blur: 0,
    "hue-rotate": 0,
    invert: 0,
    opacity: 100
  },

  vintage: {
    brightness: 110,
    contrast: 95,
    saturation: 85,
    grayscale: 10,
    sepia: 35,
    blur: 0,
    "hue-rotate": 350,
    invert: 0,
    opacity: 100
  },

  noir: {
    brightness: 90,
    contrast: 140,
    saturation: 0,
    grayscale: 100,
    sepia: 0,
    blur: 0,
    "hue-rotate": 0,
    invert: 0,
    opacity: 100
  },

  oldSchool: {
    brightness: 105,
    contrast: 110,
    saturation: 70,
    grayscale: 15,
    sepia: 25,
    blur: 1,
    "hue-rotate": 340,
    invert: 0,
    opacity: 100
  },

  warm: {
    brightness: 105,
    contrast: 105,
    saturation: 120,
    grayscale: 0,
    sepia: 20,
    blur: 0,
    "hue-rotate": 330,
    invert: 0,
    opacity: 100
  },

  cool: {
    brightness: 100,
    contrast: 110,
    saturation: 90,
    grayscale: 0,
    sepia: 0,
    blur: 0,
    "hue-rotate": 180,
    invert: 0,
    opacity: 100
  },

  faded: {
    brightness: 115,
    contrast: 80,
    saturation: 75,
    grayscale: 5,
    sepia: 10,
    blur: 0,
    "hue-rotate": 0,
    invert: 0,
    opacity: 100
  },

  dramatic: {
    brightness: 95,
    contrast: 150,
    saturation: 130,
    grayscale: 0,
    sepia: 0,
    blur: 0,
    "hue-rotate": 0,
    invert: 0,
    opacity: 100
  },

  dreamy: {
    brightness: 110,
    contrast: 90,
    saturation: 115,
    grayscale: 0,
    sepia: 10,
    blur: 2,
    "hue-rotate": 20,
    invert: 0,
    opacity: 100
  },

  inverted: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    grayscale: 0,
    sepia: 0,
    blur: 0,
    "hue-rotate": 0,
    invert: 100,
    opacity: 100
  }
};

Object.keys(presets).forEach(presetName => {
  const presetBtn = document.createElement("button");
  presetBtn.classList.add("btn")
  presetBtn.innerText = presetName;
  presetContainer.appendChild(presetBtn);

  presetBtn.addEventListener("click",() => {
    const preset = presets[presetName];
    Object.keys(preset).forEach(filterName => {
      filters[filterName].value = preset[filterName]
    })
    applyFilters();
    filterContainer.innerHTML= ""
    createFilters();
  })


})
