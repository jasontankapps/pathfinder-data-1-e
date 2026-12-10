import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={21} basicObedience={"Slay a proven wrongdoer in Ragathiel's name. It is not enough for the sacrifice to have an evil heart or evil intentions; the sacrifice must have committed evil or unlawful deeds."} basicBenefit={"Gain a +4 sacred bonus on saving throws against spells and effects cast by evil creatures."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Virtuous Combat (Sp)** ‹spell/bless weapon› 3/day, ‹spell/litany of righteousness› 2/day, or ‹spell/magic vestment› 1/day",icons1:["magic"],boon2:"**Retribution (Su)** You gain a sacred bonus equal to half your HD on damage rolls made with slashing weapons against the last creature to have physically wounded you within the last 24 hours.",icons2:[],boon3:"**Pure Soul (Sp)** You can cast ‹spell/holy aura› on yourself once per day. In addition to the effects of the spell, you gain DR 10/good and cold iron and you treat any weapon in hand as a +5 ‹magic-enh/holy› weapon for the duration of the effect.",icons3:["def","magic"]}}} />;
};

export default Info;
