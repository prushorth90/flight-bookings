package com.flightbookings.jobs

import org.apache.spark.sql.SparkSession

object BootstrapJob {
  def main(args: Array[String]): Unit = {
    val spark = SparkSession.builder().appName("flight-bookings-bootstrap").getOrCreate()

    try {
      println(s"Spark ${spark.version} is ready for flight data workloads.")
    } finally {
      spark.stop()
    }
  }
}