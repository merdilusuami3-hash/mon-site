import { NextResponse } from "next/server";

function createProjectName(idea: string) {
  const firstSentence = idea.split(/[.!?]/, 1)[0].trim();
  const words = firstSentence.split(/\s+/).slice(0, 5);
  return words.join(" ").replace(/[,:;]+$/, "") || "Nouveau projet";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Le format de la demande est invalide." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("idea" in body) ||
    typeof body.idea !== "string"
  ) {
    return NextResponse.json({ error: "Décrivez votre idée avant de continuer." }, { status: 400 });
  }

  const idea = body.idea.trim();
  if (idea.length < 10 || idea.length > 500) {
    return NextResponse.json(
      { error: "Votre idée doit contenir entre 10 et 500 caractères." },
      { status: 400 },
    );
  }

  return NextResponse.json(
    {
      id: crypto.randomUUID(),
      name: createProjectName(idea),
      summary: idea,
      audience: "À préciser avec vos premiers utilisateurs",
      features: ["Une page de présentation", "Un espace utilisateur", "Un tableau de bord simple"],
      nextStep: "Valider le besoin auprès de 3 utilisateurs potentiels.",
    },
    { status: 201 },
  );
}
