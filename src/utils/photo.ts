import * as ImageManipulator from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';

/** Gräns så att profilen får plats i lokal lagring (Android-läsning är begränsad till ca 2 MB). */
const MAX_BASE64_CHARS = 1_400_000;
const TARGET_WIDTH = 512;

/**
 * Låter användaren välja och beskära en bild och returnerar den som liten JPEG-data-URI.
 * Returnerar null om användaren avbryter. Kastar Error med läsbart meddelande vid problem.
 */
export async function pickDogPhoto(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.5,
    base64: true,
  });
  if (result.canceled || result.assets.length === 0) return null;

  const asset = result.assets[0];
  let base64: string | null | undefined = asset.base64;

  // Förminska bilden. Om det misslyckas används bilden som valdes (kvalitet 0,5) i stället.
  try {
    const context = ImageManipulator.ImageManipulator.manipulate(asset.uri);
    context.resize({ width: TARGET_WIDTH });
    const image = await context.renderAsync();
    const saved = await image.saveAsync({
      format: ImageManipulator.SaveFormat.JPEG,
      compress: 0.8,
      base64: true,
    });
    if (saved.base64) base64 = saved.base64;
  } catch {
    // använd originalet
  }

  if (!base64) throw new Error('Kunde inte läsa bilden. Försök med en annan.');
  if (base64.length > MAX_BASE64_CHARS) throw new Error('Bilden är för stor. Välj en mindre bild.');
  return `data:image/jpeg;base64,${base64}`;
}
