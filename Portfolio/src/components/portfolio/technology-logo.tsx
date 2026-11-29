import { Globe, Network } from "lucide-react";
import python from "@/assets/technology/python.svg";
import c from "@/assets/technology/c.svg";
import java from "@/assets/technology/java.svg";
import html5 from "@/assets/technology/html5.svg";
import css3 from "@/assets/technology/css3.svg";
import javascript from "@/assets/technology/javascript.svg";
import react from "@/assets/technology/react.svg";
import fastapi from "@/assets/technology/fastapi.svg";
import mysql from "@/assets/technology/mysql.svg";
import sqlite from "@/assets/technology/sqlite.svg";
import pandas from "@/assets/technology/pandas.svg";
import numpy from "@/assets/technology/numpy.svg";
import scikitlearn from "@/assets/technology/scikitlearn.svg";
import github from "@/assets/technology/github.svg";
import azuresqldatabase from "@/assets/technology/azuresqldatabase.svg";
import powerbi from "@/assets/technology/powerbi.svg";
import microsoftexcel from "@/assets/technology/microsoftexcel.svg";
import microsoftword from "@/assets/technology/microsoftword.svg";
import microsoftpowerpoint from "@/assets/technology/microsoftpowerpoint.svg";
import linkedin from "@/assets/technology/linkedin.svg";

const LOGOS: Record<string, string> = {
  python,
  c,
  java,
  html5,
  css3,
  javascript,
  react,
  fastapi,
  mysql,
  sqlite,
  pandas,
  numpy,
  scikitlearn,
  github,
  azuresqldatabase,
  powerbi,
  microsoftexcel,
  microsoftword,
  microsoftpowerpoint,
  linkedin,
};

export function TechnologyLogo({ name, className = "" }: { name: string; className?: string }) {
  const logo = LOGOS[name];
  return <span className={`technology-logo ${className}`} aria-hidden="true">{logo ? <img src={logo} alt="" loading="lazy" /> : name === "rest" ? <Network /> : <Globe />}</span>;
}
