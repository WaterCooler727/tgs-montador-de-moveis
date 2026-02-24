const UPLOAD_URL = 'https://www.tgsmontadordemoveis.com.br/upload.php';
const UPLOAD_SECRET = 'tgs-upload-secreto-2024';

const compressToBlob = (file: File, maxWidth = 1200): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('img');
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d')?.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error('Falha ao comprimir'))),
          'image/jpeg',
          0.82
        );
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const uploadImage = async (file: File): Promise<string> => {
  const blob = await compressToBlob(file);
  const form = new FormData();
  form.append('image', blob, `img_${Date.now()}.jpg`);

  const response = await fetch(UPLOAD_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${UPLOAD_SECRET}` },
    body: form,
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({})) as { error?: string };
    throw new Error(err.error ?? `Erro HTTP ${response.status}`);
  }

  const data = await response.json() as { url: string };
  return data.url;
};
