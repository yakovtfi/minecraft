const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const TILE = 40;
const COLS = Math.floor(canvas.width / TILE);
const ROWS = Math.floor(canvas.height / TILE);

const images = {
	grass: "grass.png",
	dirt: "dirt.png",
	rock: "rock.png",
	oreRed: "rock (1).png",
	oreCyan: "rock.png",
	tree: "tree.png",
	leaves: "tree-leaves.png",
}

const loaded = {};
let world = [];
let inventory = [];
let selectedTool = "cursor";
let selectedMode = "tool";

const toolRules = {
	axe: ["tree", "leaves"],
	pickaxe: ["stone", "ore"],
	shovel: ["dirt", "grass"],
	cursor: [],
};
