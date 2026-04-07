// async function ImagetoBase64(file){
//     const reader = new FileReader()
//     render.readAsDataURL(file)

//     const data =new Promise((resolveConfig,reject)=>{
//         reader.onload = () => resolve(reader.result)
//         reader.onerror = err => reject(err)
//     })
//     return data
// }
// export {ImagetoBase64}

async function ImagetoBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onload = () => resolve(reader.result);
        reader.onerror = (err) => reject(err);
    });
}

export { ImagetoBase64 };
