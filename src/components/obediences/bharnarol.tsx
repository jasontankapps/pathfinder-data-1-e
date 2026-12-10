import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={8} basicObedience={"Perform the motions of your preferred method of creation while letting your mind center on the teachings of Bharnarol. Follow any creative thoughts that arise to their conclusion."} basicBenefit={"Gain a +4 sacred bonus to AC against attacks made by constructs and a +4 sacred bonus on saves against spells and effects cast by constructs."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Inventor's Tools (Sp)** ‹spell/grease› 3/day, ‹spell/fox's cunning› 2/day, or ‹spell/secret page› 1/day",icons1:["magic"],boon2:"**Improve Item (Su)** Three times per day, you can enhance the effects of a magic item that either is consumed during use or has charges. As a <strong className=\"hl\">swift action</strong>, you can enhance a held expendable item's effects as if using either the ‹feat/Empower Spell›, ‹feat/Enlarge Spell›, or ‹feat/Extend Spell› metamagic feat. You must use the item during the same round you improve it in order to gain the benefits of the selected metamagic feat.",icons2:[],boon3:"**Transmogrify (Sp)** You can cast ‹feat/extended› ‹spell/polymorph any object› once per day.",icons3:[]}}} />;
};

export default Info;
