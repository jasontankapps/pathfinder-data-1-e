import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={12} basicObedience={"Consume the flesh or blood of your own people and reflect on the pain and death required to grant strength and life; if this is your own flesh or blood, the process deals 1d6 points of damage."} basicBenefit={"Gain a +4 insight bonus against effects that would cause you to become sickened or nauseated. You can survive by eating rotting and diseased food with no ill effect."} benefitIcons={["def"]} monitor={{simple:{boon1:"**Carrion Eater (Sp)** ‹spell/decompose corpse› 3/day, ‹spell/animal aspect› 2/day, or ‹spell/cure serious wounds› 1/day",icons1:["magic"],boon2:"**Devourer (Ex)** You gain a bite attack that deals 1d4 points of damage (1d3 for small creatures) plus your Strength modifier. If you confirm a critical hit with this attack, it also deals 1 point of ‹rule/bleed› damage. If you already have a bite attack, your bite deals 2 points of bleed damage on a critical hit. You are considered proficient with this attack.",icons2:[],boon3:"**New from Old (Sp)** You can cast ‹feat/extended› ‹spell/polymorph any object› once per day.",icons3:[]}}} />;
};

export default Info;
