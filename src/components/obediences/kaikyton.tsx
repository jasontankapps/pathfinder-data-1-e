import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={121} basicObedience={"Spend an hour stitching mortal flesh."} basicBenefit={"The creature you stitch gains a number of ‹rule/temporary hit points› equal to half its Hit Dice (lasting 24 hours or until lost). You know when any of these hit points are lost."} benefitIcons={["aid"]} fiendish={{simple:{boon1:"‹spell/stone shape› 1/day",icons1:["magic"],boon2:"‹spell/greater polymorph› 1/day",icons2:["magic"],boon3:"‹spell/shapechange› 1/day",icons3:["magic"]}}} type="kyton_demagogue" />;
};

export default Info;
