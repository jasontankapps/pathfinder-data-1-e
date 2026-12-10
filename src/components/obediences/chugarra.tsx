import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Either butcher an animal or work on the crafting of a leather garment."} basicBenefit={"Gain immunity to ‹rule/bleed› effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/blood biography› 1/day",icons1:["magic"],boon2:"‹spell/finger of death› 1/day",icons2:["magic"],boon3:"‹feat/quickened› ‹spell/slough› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;
