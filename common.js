function readImage(fileInput, callback){
  const file = fileInput.files[0];
  if(!file){ callback(null); return; }
  const reader = new FileReader();
  reader.onload = function(e){ callback(e.target.result); };
  reader.readAsDataURL(file);
}
function imageCell(src){
  return src ? `<img class="thumb" src="${src}" alt="Изображение">` : `<div class="no-img">нет</div>`;
}
