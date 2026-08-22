ThisBuild / organization := "com.flightbookings"
ThisBuild / version := "0.1.0"
ThisBuild / scalaVersion := "2.12.20"

lazy val root = (project in file("."))
  .settings(
    name := "flight-bookings-spark-jobs",
    libraryDependencies += "org.apache.spark" %% "spark-sql" % "3.5.6" % Provided,
    Compile / run / fork := true
  )