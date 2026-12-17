// Pod reset sequence, as written by Joe (same content as the "Réinitialisation des pods" procedure).
// Used as the sub-steps of the "Pod ne se couple pas" troubleshooting guide.
export const POD_RESET_STEPS_FR = [
  "Aller à la page « Pods » en mode installateur AP et supprimer tous les pods (les boutons de suppression sont tout à droite ; il faudra peut-être faire défiler la page horizontalement pour les voir).",
  "Réinitialiser tous les pods qui ne clignotent pas en violet, comme décrit dans les étapes suivantes.",
  "Retirer les piles du pod.",
  "Maintenir le bouton boost enfoncé et réinsérer les piles (tout en continuant à maintenir le bouton boost enfoncé).",
  "Attendre que le voyant rouge du pod cesse de clignoter (cela peut prendre environ 15 secondes). Le voyant devient ensuite violet et clignote.",
  "Recoupler le pod en suivant la procédure décrite dans « Couplage des pods ».",
]

export const POD_RESET_STEPS_EN = [
  'Go to the "Pods" page in AP installer mode and remove all pods (the remove buttons are on the far right; you may need to scroll the page sideways to see them).',
  'Reset any pod that is not flashing purple, as described in the following steps.',
  'Remove the batteries from the pod.',
  'Hold down the boost button and re-insert the batteries while still holding the boost button.',
  'Wait for the pod\'s red LED to stop flashing (this can take around 15 seconds). The LED then turns purple and flashes.',
  'Re-pair the pod following the procedure described in "Pairing pods".',
]
export const POD_RESET_STEPS_IT = [
  'Vai alla pagina «Pod» in modalità installatore AP ed elimina tutti i pod (i pulsanti di eliminazione sono all\'estrema destra; potrebbe essere necessario scorrere la pagina in orizzontale per vederli).',
  'Reimposta tutti i pod che non lampeggiano in viola, come descritto nei passaggi seguenti.',
  'Rimuovi le batterie dal pod.',
  'Tieni premuto il pulsante boost e reinserisci le batterie (continuando a tenere premuto il pulsante boost).',
  'Attendi che il LED rosso del pod smetta di lampeggiare (può richiedere circa 15 secondi). Il LED diventa poi viola e lampeggia.',
  'Riassocia il pod seguendo la procedura descritta in «Associazione dei pod».',
]
export const POD_RESET_STEPS = POD_RESET_STEPS_FR
