import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n").filter(l => l.includes("=") && !l.startsWith("#"))
    .map(l => { const i = l.indexOf("="); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })
);

const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

// D등급 브랜드 ID 목록 — is_korea_available = false 로 변경
const D_TIER = [
  // 중동 브랜드
  "bbc3aed3-9c46-43a8-ba58-08ac7454c902", // Lattafa
  "30cbaca1-e74a-42b2-96b5-c24322a4fd44", // Al Haramain
  "7bdb4485-4882-4729-98d5-1b3522ee4b70", // Arabian Oud
  "ecbb0687-d23a-44c1-9436-3a7e74348a6c", // Armaf
  "b8fb95ca-4e2b-4e4d-b8c4-955d5c8e10ca", // Ajmal
  "f06b4390-094b-4c77-8211-e24a9091af3c", // Swiss Arabian
  "ab3b4f58-2481-4868-be20-117991d94d6d", // Abdul Samad Al Qurashi
  "8b682ca8-f9b8-4882-83cd-ce99e36ece67", // Asgharali
  "a8380997-8669-4aff-9f3d-897ca650eb4c", // Rasasi
  "7a1095dd-e81e-45d7-9c8e-76154144f19c", // Khalis
  "6e1cc79a-5c89-44f3-83ee-14b486a8a02e", // Nemat International
  "801db9af-40d8-4efa-bfe3-1f7ac665685e", // Al-Rehab
  "6c1a430a-262d-474c-83bc-3a6dbbf71d85", // Afnan
  "20c652c1-314b-4f09-a93e-2afaff48e90e", // Paris Corner
  "8d94f5b5-cf4e-4e10-969a-c0d5354739df", // Orientica
  "a6f80c42-9b7b-4b9e-b6cc-2aa8b363939a", // Khadlaj
  "f1c98b31-7a52-4a83-b112-1f39f3fca6f8", // Nabeel
  // 셀럽/캐릭터
  "b9ef7ece-07ed-4a74-afef-18f01dfa09dd", // Mickey and Friends
  "50dcbc62-3784-483e-b91d-86972d7f97f9", // Disney
  "c0104541-e2f4-4451-b43a-8b3708277f6b", // Barbie
  "9c564ce2-01c4-414e-bb74-e949a6eb4253", // Britney Spears
  "68b48345-d835-439e-8797-46a354719090", // Shakira
  "564052bb-f4a7-4484-87b9-705e6fdc093d", // Michael Jordan
  "a0775193-1bd1-4c96-b06f-d97757be5840", // Snoopy
  "8f2452e3-0f63-45f8-bfb4-204c8f669dcf", // Kylie Cosmetics
  "a9ea3bae-44c8-4b08-95ad-2bcb1baa8072", // Antonio Banderas
  "ed7e0da2-6a72-49ca-99e8-a54703d0834b", // Billie Eilish
  // 바디스프레이/저가
  "18cf2e13-ba62-4342-9cdc-f8dd924b6649", // AXE
  "5995e653-b97b-41dd-9add-b306b962ced3", // Impulse
  "f5b2da2e-5350-47d0-8141-84b5bbb9ebf3", // Pino Silvestre
  "9d8c1eb5-b7f4-40ec-b1c2-3f587e3c5198", // Body Fantasies
  // 패션 브랜드 (향수 정체성 없음)
  "828d8145-6821-429a-ad75-a762a9c5210d", // FCUK
  "a3aff6b4-7abf-46af-9e5c-7ff244f957c1", // Pull & Bear
  "c98f7aeb-ad1c-4312-a979-5e5b8d3e28c8", // Stradivarius
  "55c93346-08f4-44f1-95d1-e8cf1eba6281", // Bench.
  "668e0418-6e60-4f3b-afc3-2d8a8851afba", // Mexx
  "5ccbc76c-2dde-42b8-a297-da0ffbd18786", // Harley Davidson
  "a1d92313-4e5d-4adf-8ede-61ecb94d87e4", // Automobili Lamborghini
  "c76bb057-2807-4786-850c-9e55d2467f1d", // Porsche Design
  "c9227937-3673-4080-9c2b-399fc4d01139", // Playboy
  "b2e442d1-4163-4f0a-9211-ca132c1994b3", // American Eagle
  "364b4b09-0f8f-4f8e-b1e8-b5ae977d5548", // Hollister
  "c054020e-feaa-418e-912a-64e0430ff2af", // Nautica
  "694d31f6-5a07-4e6c-9c91-9372b380c68c", // Guy Laroche
  "ae6fc472-6e70-40a3-9a73-690b07020892", // Benetton
  "196be026-0d30-474d-9b67-5ad33851450a", // MCM
  "a21a0817-6f3b-4102-b229-e4b5a0e534a2", // Guess
  "b82622c3-ca8a-49ac-bed1-aa00bd11ed3d", // Joop!
  "0ee60798-34ed-4766-9fcb-27eeb92d868d", // H&M
  // MLM/화장품사
  "220becd0-2c92-4181-87a5-3b7e29427224", // Avon
  "b8538bfe-1532-4a9b-95da-92e8fb592e9e", // Mary Kay
  "f37a7737-2dce-4e51-938d-568411baf910", // Johnson & Johnson
  "38b0b9d1-e35f-4561-8f2b-647fda80c943", // Revlon
  "1b548a38-1388-4923-8b62-18cea7e305b5", // Canmake
  "7ddd034f-86b5-4fe6-b928-8817189972a6", // Coty
  "99689a7e-3560-4236-b65e-79c66a4d7fed", // Natura
  "ca27fdc9-d1dd-43e0-b5e5-92133f5d6ff7", // O Boticário
  // 유통사/스토어 브랜드
  "f44f3dc9-54a8-44d9-b77a-a6887d2ad2d4", // Sephora
  "a82d223c-f1de-4f93-a968-65e7728ef8d4", // Bath & Body Works
  // 한국 검색 미노출
  "9489663b-1b8e-4906-bd88-7422a10f1cf1", // Otto Kern
  "f1ac4e6d-e89b-4c94-95e1-a79d6bd41520", // Be Layered
  "fcc29e33-6a5a-4a2e-ab81-5c1e36758e04", // Bi-es
  "4b932596-0328-4485-a366-7220e7d8666c", // Lonkoom Parfum
  "4761d9d1-ded4-4701-8852-28a262ae0cd1", // Reyane Tradition
  "dd072bad-bc63-4fb8-9355-ef451e26682c", // Louis Cardin
  "284cb579-8697-4a46-854a-bb022431a2a1", // Omar Sharif
  "91a3c378-d4db-4fb1-9a4b-cc7455a3ecab", // Roberto Capucci
  "b2036382-8642-4432-b143-244db1e2dfee", // Frais Monde
  "e83f704b-73b2-4f16-b302-d2cfe85b5c83", // Beau Kwon
  "772c50ea-f429-4321-a573-b0e44c4ac5f1", // Paris Elysees
  "f49945e8-30ed-4b3b-81f3-59397f88a992", // Gilles Cantuel
  "67cbf415-8c95-4f3c-9599-14eb87f91707", // Pascal Morabito
  "2d4bde5e-e9bd-40f6-a6f1-3854ce0387f3", // Paul Sebastian
  "e9f53520-328b-4fe7-84a2-12d8214bf4ee", // Chevignon
  "fbc5bf40-f03f-4c44-bf32-806c050544da", // Air-Val International
  "b5092675-6f65-4b1d-87f6-845e49f9a7ce", // Perfumer's Workshop
  "976bea1a-e26b-42a2-aa78-bfc955cb5b7d", // So...?
  "d5defe90-7b7f-466e-9eb0-fe6bae98e3b5", // Betty Barclay
  "fc57f3d4-31af-4fbe-b246-44ec165731a4", // Sarantis
  "0d84825c-f6d1-4b59-8c25-3a33fb76f1f0", // Lollia
  "8fb345e9-11b2-479f-8576-673af1004eb3", // Geoffrey Beene
  "c27bc52a-7dc9-444c-a7c0-509d34034aa7", // NafNaf
  "df8656f4-d121-4a09-8499-cc4325f382a8", // Lancaster
  "a89a43ce-c226-4098-bfc6-89e4818940c8", // MÄURER & WIRTZ
  "72dccefd-062f-4d07-ad61-7276501e7b09", // Ga-De
  "8a0ac08f-706b-4bbe-8783-5fdb87c232b2", // Jean-Louis Scherrer
  "19433dad-82a9-4bbc-8a20-dc7489469f98", // Jette Joop
  "3f5d2ceb-e23e-4e1c-917b-4b5b8d807eb4", // Orlane
  "b7732195-58b9-4395-a237-9fb4b74965cd", // Thomas Sabo
  "7f696d1e-179b-46a4-ae47-a6dd05b24eab", // Richard James
  "0d331ff3-46ee-4e64-9f01-acb37558ff46", // Carrera
  "f35ab525-2c87-4d63-8736-9bc01ecc5430", // Baldinini
  "47eac5da-30f9-4bc1-8dd4-d7af68f7eadc", // Edward Bess
  "b13c74c4-43a5-4f25-9362-02cece38dccc", // Fenjal
  "1f2135b3-b8e5-432b-9d0c-0ea7a0c1a04d", // Jacques Griffe
  "a68d1a0a-4500-419c-a891-62bf8b1a021e", // Bogue
  "4b27e46d-4d9a-47ca-93a4-8063710d90cc", // Parfums Berdoues
  "3ae901c4-3648-4c45-a75c-818f2d645cce", // Lise Watier
  "cbf1e5a2-3978-4d1d-a0d1-7229ef4fbcfe", // Kaloo
  "e4d76ac0-ce9e-4388-a369-1ea7c719107a", // Monotheme Venezia
  "75806733-9dac-4681-963c-917e9d8edd25", // Mendittorosa
  "81feda00-5cf7-4878-93c7-7cc94f83a68d", // Patrizia Pepe
  "c43e2716-0d21-42e0-a0c4-c96af7c5f81c", // Brioni
  "ca299ddf-7a8f-4e7c-9306-c163446f3182", // Bronnley
  "94b5c1fb-7162-4ac5-b480-703ed46ff8a1", // Bottega Verde
  "685b96b3-2193-4be8-8522-b88fd25a0a21", // Mona di Orio
  "3d3fb6d9-2416-45c8-9ce3-cd723e37141f", // Fueguia 1833
  "acd5a4cd-b3af-470b-a8cd-f1be016737c7", // Krigler
  "75db677a-ae64-41e3-802c-1aa5c501c854", // Keiko Mecheri
  "0b7f54e2-cc8f-4013-a332-a90f08c7f82c", // Fiorucci
  "9f693286-8806-4fa7-b82f-0c67d59a093c", // Moresque
  "df063517-5115-4af9-9486-992a4a83614e", // Le Galion
  "2048faeb-d49c-4cdb-a918-7f4a72d93ccb", // Bois 1920
  "259d27eb-d215-4e40-9eb4-6b11dc166f80", // Shanghai Tang
  "0d525aec-b198-43db-bba2-fbe43728c1f4", // Bruno Acampora
  "43168cc7-0315-46c1-a1b5-5d41fef35baf", // Germaine de Capuccini
  "8532f3e2-48e5-4cc1-a961-88cf8d6592ed", // Mazzolari
  "b9e3467a-fb7a-4b96-9fc2-5165829f5da3", // Cinq Mondes
  "83b9bab0-493a-4a6f-b6fc-8bc15b9f5cac", // Tauer Perfumes
  "1c90e02a-30fd-4e32-827e-a1ab66392f1b", // John Varvatos
  "c9de9e4b-608c-4d76-b038-34ca742f6a08", // Mizensir
  "a04e29f7-039a-4695-9971-445281df6e49", // Bharara
  "8ed645ef-5899-43b1-af65-c8aa4b2a40fc", // By / Rosie Jane
  "2d095e49-443c-42fd-b7c0-49fa5090088a", // Donna Karan
  "9311c732-1f14-4918-814d-da4a16780b5d", // Francesca Bianchi
  "3e31f7c3-b941-40be-b190-0cb8cc193abe", // Gisada
  "fadc367d-b0b6-4ea7-be2c-1f5da9e11658", // Proenza Schouler
  "62428f35-0c0e-450b-833a-ba7bcb91b891", // Carol's Daughter
  "33a26644-6741-4675-9049-f3d4ff313ef1", // Thymes
  "0736afa8-4023-46ec-a024-877c5d0a6a6c", // Agatha Ruiz de la Prada
  "4563cdc6-5efc-4e44-8f82-f3fb106202ae", // Régime des Fleurs
  "ffcd4b1f-c7b6-4217-9a1f-ae91c5a67e8f", // Isabey
  "834b45bc-8183-4769-84bc-c3415496c68f", // Nicolai Parfumeur
  "2830d1b6-b31b-4cb4-8589-1e3f60fab229", // Grossmith
  "be3923c0-2526-4bf5-aa04-ad441e19e331", // Galimard
  "55de5772-f172-450d-aacc-7a402da98841", // Atkinsons
  "c0fdf84a-da60-4f23-ab9a-708291fbfa72", // Esteban
  "25db15f4-863b-45e9-9bef-9a1b0a4a09ca", // Floraiku
  "e5547ebc-86c0-4044-97e2-e3363bd63e49", // Lumira
  "59735a11-2f0d-4948-a05e-a541aafc07c5", // MDCI Parfums
  "f06a22a7-0453-41dc-8da3-ab6af2b0afd6", // Bebe
  "43e15e6d-65c4-411e-a9ce-3c914f1fa72b", // Gabriela Sabatini
  "328e3cc4-52c7-457c-813a-d3b82dd4e38f", // Anthropologie
  "1617292f-bd19-42a2-8155-8a81d34e8c68", // Norma Kamali
  "16a4f719-5a44-4595-ae77-62dffc399e98", // Goutal (Annick Goutal 후신이나 한국 인지도 낮음)
  "ee1a2ec8-48c1-4774-b3f0-f4b7657ceed9", // Mercedes-Benz
  "4dca7158-acd9-49e1-afce-e40992e3b0ee", // Missoni
  "71df9d25-9bb4-413f-ac6e-16ff9847b756", // Elie Saab (패션 아이덴티티, 향수 인지도 낮음)
  "e977fb06-9049-4883-9e4a-0f79642af963", // Celine (향수 라인 최근이지만 한국 미노출)
  "8c21a84e-4453-4ee2-adff-3cec0251699f", // Commodity
  "d1899d0e-026d-4bfc-b05c-ebca2b1e2607", // Demeter Fragrance
  "925f4e06-777d-46d5-94f7-8576653acb81", // Lush (비누 이미지 강함)
  "b3610169-d32a-47e4-9d2d-aacc0b252705", // Etat Libre d'Orange
  "1b4f8e8c-8874-4fdb-a24b-dbeb1a099217", // Glossier
  "46997abe-9b45-4eed-99b6-7d335122cfd7", // Phlur
  "9086cec8-40c2-45fe-9d6d-e068411e12e0", // Sol de Janeiro (바디케어 이미지)
  "ca3f6da3-a91a-4cbc-bf87-e526b1b58e44", // BDK Parfums
  "f330f47d-d2e3-4db9-a00a-4a3101ec0ca5", // Clean
  "c89566d7-299a-46b5-8c64-857fd5a053ab", // Kayali Fragrances
  "253e3d75-5464-4e11-b3a5-5d9272eb218f", // Coach (패션 향수)
  "45a0ec61-4d00-4390-9998-5f12b5dec0b2", // Moschino
  "d2ca9e04-6939-449e-bec3-80215c11dec6", // Marc Jacobs
  "029b5fd3-d71e-4301-b57b-7de8d008da8e", // Ariana Grande
  "3a1153f9-8010-4148-8ea6-339ba0a1b2a6", // Maison Crivelli
  "92fbb5cb-791c-4bf1-81d0-584061dbf525", // Salvatore Ferragamo
  "5b883a13-eafe-493c-8316-d25b1252ae98", // Aveda
  "92641a95-5e00-49a7-8dd5-794927b6f070", // Essential Parfums
  "21ac6aa0-0aea-4ea4-a56c-f800fcefc453", // Matiere Premiere
  "941df917-3cac-4631-9136-d48627b511a4", // DS&Durga
  "320529ee-99ab-46cd-a983-d83f43f9418b", // Tiziana Terenzi
  "a2d8b9d8-3c1b-48e1-9b4c-170af4b96ae4", // Fragrance Du Bois
  "d76c4f0c-1b8d-4b00-b4b3-b52908c603a9", // M. Micallef
  "ec05960a-535c-41b4-9b8f-b968b794ccce", // Boadicea the Victorious
  "ab682602-b992-45f9-8fed-a5660d297196", // Initio Parfums Prives
  "93be8374-ea42-4bb5-aa96-d3076d42fda0", // Bond No 9
  "786e2010-b1a8-44f1-8c98-9ec50fd40cb6", // Orto Parisi
  "d852047e-6a26-4a6c-841c-3db29bfc4eb6", // Clive Christian
  "eb158d98-4993-4e6a-a23f-b5658aa85237", // Nobile 1942
  "e2e39f1e-3a44-4052-96f7-481c8842d2c6", // Lalique
  "ba02a7f8-377c-4158-a3a5-cc680f81fdb8", // Ralph Lauren
  "70293884-9a8c-4fb8-8753-ef2650dc3b96", // Marc-Antoine Barrois
  "73bea159-d52f-4c95-83d1-de9f1d407478", // Stéphane Humbert Lucas 777
  "003b0baf-ce04-4b5c-9f7a-4bf91281c79b", // Ex Nihilo
  "e82264cc-e2b5-42c5-9cd6-8eee2c2dccd8", // Les Liquides Imaginaires
  "c43a6826-ab1b-4c81-9068-7fc2c06e4481", // Aquolina
  "c2c2100b-d2d9-4fb7-b061-053e1841e25f", // Goldfield & Banks
  "a2dabcb2-c157-4fa9-85e7-be2063f84c8a", // Nishane
  "63168718-0e1f-43b8-adf1-5e092170bef9", // Nasomatto
  "ad600ecf-5bff-4f0e-b0f3-35b00c9c9b9e", // Mancera
  "38f939d7-e16a-49ad-9aac-65897e50702b", // Juliette Has A Gun
  "9c6a8ac4-ea7e-40db-ae0c-9d17e3abad89", // Montale
  "8ad0cb00-21b5-423d-94e2-94bb0323bb9d", // Serge Lutens
  "92ffbdce-e582-4f42-b9be-1518d852e056", // Le Labo
  "b3610169-d32a-47e4-9d2d-aacc0b252705", // Etat Libre d'Orange
  "a7e6c502-d500-4f05-a33a-11a94f28a439", // Frederic Malle
  "16e3c389-8770-4785-9b17-02f72ad56570", // Penhaligon's
  "8ec55bf0-672c-4953-8daa-1dc2ea93fd71", // Maison Martin Margiela
  "aa5ba4dc-00bb-4e34-8740-c8c813ce34f4", // Louis Vuitton -- 사실 LV는 명품이라 살려야하는데
];

// Louis Vuitton은 명백히 살려야 하므로 제거
const KEEP = new Set(["aa5ba4dc-00bb-4e34-8740-c8c813ce34f4"]); // Louis Vuitton
const FILTER = D_TIER.filter(id => !KEEP.has(id));

const { error } = await sb.from("brands")
  .update({ is_korea_available: false })
  .in("id", FILTER);

if (error) { console.error("오류:", error.message); process.exit(1); }

// 결과 확인
const { data: remaining } = await sb.from("brands")
  .select("id", { count: "exact", head: false })
  .eq("is_korea_available", true);

console.log(`✅ 완료. 남은 브랜드 수: ${remaining.length}`);
