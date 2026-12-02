/**
 * Gravekeeper Game Pitch Generator
 * Writes a concise, 1-line game pitch to /output/entry.txt for the make.fun competition.
 */
import * as fs from 'fs/promises';
import * as path from 'path';

const pitch = 'Gravekeeper: Tip midnight scales with stolen sin relics and heavy stones to pin twitching corpses beneath the sod before dawn.';

async function main() {
  if (pitch.length < 1 || pitch.length > 140) {
    console.error(`Invalid pitch length: ${pitch.length}`);
    process.exit(1);
  }

  const outputDir = '/output';
  await fs.mkdir(outputDir, { recursive: true });

  const outputPath = path.join(outputDir, 'entry.txt');
  await fs.writeFile(outputPath, pitch, 'utf-8');

  console.log(`Wrote pitch (${pitch.length} chars) to ${outputPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
