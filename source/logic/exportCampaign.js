import { CLASSES_DATA, SPECIES_DATA } from '../data';
import { parseCampaignImport } from './campaignSchema';

/** Dispara la descarga de un archivo de texto en el navegador. */
export function triggerFileDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Genera la cadena JSON serializada de la campaña completa. */
export function buildCampaignJson(edition, strictMode, campaign) {
  return JSON.stringify({ edition, strictMode, campaign }, null, 2);
}

/** Genera el compendio Markdown compatible con enlaces [[Entrada]] de Obsidian. */
export function buildObsidianMarkdown(edition, campaign) {
  let md = `# ${campaign.worldName} (Compendio de Campaña)\n`;
  md += `*Edición Oficial: D&D ${edition} | Exportado desde Grimorio Arcano VTT*\n\n---\n\n`;
  md += `## Personajes Jugadores\n\n`;
  (campaign.characters || []).forEach((c) => {
    const sp = SPECIES_DATA.find((s) => s.id === c.speciesId)?.name || c.speciesId;
    const cl = CLASSES_DATA.find((item) => item.id === c.primaryClassId)?.name || c.primaryClassId;
    md += `### [[${c.name}]]\n- **Especie y Clase:** ${sp} — ${cl} Nv. ${c.primaryLevel}\n- **Notas:** ${c.notes || 'Sin notas'}\n\n`;
  });

  md += `## Entradas del Mundo\n\n`;
  (campaign.worldEntries || []).forEach((e) => {
    md += `### [[${e.name}]] (${e.category.toUpperCase()})\n`;
    if (e.category === 'settlements') {
      md += `- **Tipo:** ${e.settlementType} | **Población:** ${e.population} hab. | **Gobierno:** ${e.government}\n`;
    } else if (e.category === 'deities') {
      md += `- **Alineamiento:** ${e.alignment} | **Plano:** ${e.plane} | **Dominios:** ${(e.domains || []).join(', ')}\n`;
    }
    md += `\n${e.summary}\n\n`;
  });

  md += `## Línea de Tiempo\n\n`;
  (campaign.calendar?.events || []).forEach((ev) => {
    md += `- **${ev.year} (${ev.day} de ${ev.month}) — ${ev.title}** [${ev.category}]: ${ev.desc}\n`;
  });

  return md;
}

/** Parsea y valida un JSON de campaña importado (ver campaignSchema.parseCampaignImport). */
export function parseImportedCampaign(jsonText) {
  const res = parseCampaignImport(jsonText);
  return res.valid
    ? { valid: true, campaign: res.content, edition: res.edition, dropped: res.dropped }
    : { valid: false, campaign: null, edition: null, error: res.error };
}
