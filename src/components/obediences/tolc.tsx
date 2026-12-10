import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={26} basicObedience={"Kneel naked outdoors at night while dipping your hands in two bowls of tepid water. Slowly raise your hands above your head and hold them there until the water from both bowls has evaporated."} basicBenefit={"Gain a +4 sacred bonus on saves against cold effects."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Frozen Magic (Sp)** ‹spell/mount› (caribou only) 3/day, ‹spell/chill metal› 2/day, or ‹spell/protection from energy› 1/day",icons1:["magic"],boon2:"**Icy Shards (Su)** Three times per day, you can breathe a 15-foot cone of ice particles. The cone deals 1d6 points of damage per HD you possess (maximum 15d6). Half this damage is cold damage, while the other half is slashing damage. A Reflex save (DC 10 + 1/2 your HD) halves damage taken from this attack.",icons2:[],boon3:"**Glacial Dark (Sp)** You can cast ‹spell/polar midnight› once per day.",icons3:["magic"]}}} />;
};

export default Info;
