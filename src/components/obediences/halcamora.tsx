import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={14} basicObedience={"Pour half of a bottle of wine onto fertile earth. Drink the rest of the wine yourself while praying to Halcamora."} basicBenefit={"Gain a +4 sacred bonus on saves against ‹rule/bleed› and disease effects."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Bountiful Spirit (Sp)** ‹spell/goodberry› 3/day, ‹spell/tree shape› 2/day, or ‹spell/plant growth› 1/day",icons1:["magic"],boon2:"**Touch of Wine (Su)** Once per day, you can make a touch attack to cause a creature to become intoxicated. If your attack is successful, the target takes 1d6 points of ‹rule/Dexterity, Wisdom, and »Charisma damage›. The damage is halved with a successful Fortitude save (DC 10 + 1/2 your HD + your Wis modifier).",icons2:[],boon3:"**Divine Gardener (Sp)** You can cast ‹spell/control plants› three times per day. This ability is the equivalent of an 8th-level spell.",icons3:["magic"]}}} />;
};

export default Info;
